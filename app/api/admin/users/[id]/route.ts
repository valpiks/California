import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const updateUserRoleSchema = z.object({
	role: z.enum(['USER', 'ADMIN'], 'Invalid role'),
});

export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const body = await request.json();
	const result = updateUserRoleSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}
	const { role } = result.data;

	const user = await prismaClient.user.update({
		where: { id: parseInt(id) },
		data: { role },
		select: {
			id: true,
			name: true,
			email: true,
			role: true,
			createdAt: true,
		},
	});

	return NextResponse.json(user);
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const userId = parseInt(id);

	if (Number.isNaN(userId)) {
		return NextResponse.json(
			{ error: 'Некорректный идентификатор пользователя' },
			{ status: 400 },
		);
	}

	if (auth.userId === userId) {
		return NextResponse.json(
			{ error: 'Нельзя удалить текущего администратора' },
			{ status: 400 },
		);
	}

	const existingUser = await prismaClient.user.findUnique({
		where: { id: userId },
		select: { id: true },
	});

	if (!existingUser) {
		return NextResponse.json(
			{ error: 'Пользователь не найден' },
			{ status: 404 },
		);
	}

	await prismaClient.$transaction(async tx => {
		const orders = await tx.order.findMany({
			where: { userId },
			select: { id: true },
		});

		const orderIds = orders.map(order => order.id);

		if (orderIds.length > 0) {
			await tx.orderItem.deleteMany({
				where: { orderId: { in: orderIds } },
			});

			await tx.order.deleteMany({
				where: { id: { in: orderIds } },
			});
		}

		await tx.cart.deleteMany({ where: { userId } });
		await tx.review.deleteMany({ where: { userId } });
		await tx.address.deleteMany({ where: { userId } });
		await tx.paymentMethod.deleteMany({ where: { userId } });
		await tx.user.delete({
			where: { id: userId },
		});
	});

	return NextResponse.json({ message: 'User deleted' });
}
