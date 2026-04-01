import { requireAuth } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const createAddressSchema = z.object({
	name: z.string().min(1, 'Название адреса обязательно'),
	street: z.string().min(1, 'Улица обязательна'),
	city: z.string().min(1, 'Город обязателен'),
	postalCode: z.string().min(1, 'Почтовый индекс обязателен'),
	country: z.string().optional(),
	isDefault: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
	try {
		const auth = requireAuth(request);
		if (!auth.isValid) {
			return auth.error;
		}

		const addresses = await prismaClient.address.findMany({
			where: { userId: auth.userId },
			orderBy: { isDefault: 'desc' },
		});

		return NextResponse.json(addresses);
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const auth = requireAuth(request);
		if (!auth.isValid) {
			return auth.error;
		}
		const userId = auth.userId!;

		const body = await request.json();
		const result = createAddressSchema.safeParse(body);

		if (!result.success) {
			const error = JSON.parse(result.error.message)[0].message;
			return NextResponse.json({ error: error }, { status: 400 });
		}
		const { name, street, city, postalCode, country, isDefault } = result.data;

		if (isDefault) {
			await prismaClient.address.updateMany({
				where: { userId },
				data: { isDefault: false },
			});
		}

		const address = await prismaClient.address.create({
			data: {
				userId,
				name,
				street,
				city,
				postalCode,
				country: country || 'Россия',
				isDefault: isDefault || false,
			},
		});

		return NextResponse.json(address, { status: 201 });
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}
