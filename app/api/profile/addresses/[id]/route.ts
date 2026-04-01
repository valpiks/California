import { requireAuth } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const updateAddressSchema = z.object({
	name: z.string().min(1, 'Название адреса обязательно'),
	street: z.string().min(1, 'Улица обязательна'),
	city: z.string().min(1, 'Город обязателен'),
	postalCode: z.string().min(1, 'Почтовый индекс обязателен'),
	country: z.string().optional(),
	isDefault: z.boolean().optional(),
});

export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	try {
		const user = await requireAuth(request);
		if (!user) {
			return NextResponse.json(
				{ error: 'Пользователь не авторизован' },
				{ status: 401 },
			);
		}

		const addressId = parseInt(id, 10);
		const body = await request.json();
		const result = updateAddressSchema.safeParse(body);

		if (!result.success) {
			const error = JSON.parse(result.error.message)[0].message;
			return NextResponse.json({ error: error }, { status: 400 });
		}
		const { name, street, city, postalCode, country, isDefault } = result.data;

		const existingAddress = await prismaClient.address.findFirst({
			where: { id: addressId, userId: user.userId },
		});

		if (!existingAddress) {
			return NextResponse.json({ error: 'Адрес не найден' }, { status: 404 });
		}

		if (isDefault) {
			await prismaClient.address.updateMany({
				where: { userId: user.userId },
				data: { isDefault: false },
			});
		}

		const updatedAddress = await prismaClient.address.update({
			where: { id: addressId },
			data: {
				name,
				street,
				city,
				postalCode,
				country,
				isDefault,
			},
		});

		return NextResponse.json(updatedAddress);
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	try {
		const user = await requireAuth(request);
		if (!user) {
			return NextResponse.json(
				{ error: 'Пользователь не авторизован' },
				{ status: 401 },
			);
		}

		const addressId = parseInt(id, 10);

		const existingAddress = await prismaClient.address.findFirst({
			where: { id: addressId, userId: user.userId },
		});

		if (!existingAddress) {
			return NextResponse.json({ error: 'Адрес не найден' }, { status: 404 });
		}

		await prismaClient.address.delete({
			where: { id: addressId },
		});

		return NextResponse.json({ message: 'Адрес удален' });
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}
