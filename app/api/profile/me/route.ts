import { requireAuth } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const updateProfileSchema = z.object({
	name: z.string().min(1, 'Имя обязательно'),
	email: z.email('Некорректный email'),
	phone: z.string().optional(),
});

export async function GET(request: NextRequest) {
	try {
		const auth = requireAuth(request);
		if (!auth.isValid) {
			return auth.error;
		}

		const user = await prismaClient.user.findUnique({
			where: { id: auth.userId },
			select: {
				id: true,
				name: true,
				email: true,
				phone: true,
				createdAt: true,
			},
		});

		if (!user) {
			return NextResponse.json(
				{ error: 'Пользователь не найден' },
				{ status: 404 },
			);
		}

		return NextResponse.json(user);
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}

export async function PUT(request: NextRequest) {
	try {
		const auth = requireAuth(request);
		if (!auth.isValid) {
			return auth.error;
		}

		const body = await request.json();
		const result = updateProfileSchema.safeParse(body);

		if (!result.success) {
			const error = JSON.parse(result.error.message)[0].message;
			return NextResponse.json({ error: error }, { status: 400 });
		}
		const { name, email, phone } = result.data;

		const existingUser = await prismaClient.user.findFirst({
			where: {
				email,
				id: { not: auth.userId },
			},
		});

		if (existingUser) {
			return NextResponse.json(
				{ error: 'Этот email уже используется' },
				{ status: 400 },
			);
		}

		const updatedUser = await prismaClient.user.update({
			where: { id: auth.userId },
			data: {
				name,
				email,
				phone: phone || null,
			},
			select: {
				id: true,
				name: true,
				email: true,
				phone: true,
				createdAt: true,
			},
		});

		return NextResponse.json(updatedUser);
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}
