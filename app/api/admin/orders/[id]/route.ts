import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const orderSchema = z.object({
	status: z.enum(
		['PENDING', 'COMPLETED', 'CANCELLED'],
		'Статус должен быть корректным',
	),
});

export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const body = await request.json();
	const result = orderSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const { status } = result.data;

	if (!status || !['PENDING', 'COMPLETED', 'CANCELLED'].includes(status)) {
		return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
	}

	const order = await prismaClient.order.update({
		where: { id: id },
		data: { status },
		include: {
			user: { select: { name: true, email: true } },
			orderItems: {
				include: { product: { select: { name: true, price: true } } },
			},
		},
	});

	return NextResponse.json(order);
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const existingOrder = await prismaClient.order.findUnique({
		where: { id },
		select: { id: true },
	});

	if (!existingOrder) {
		return NextResponse.json({ error: 'Заказ не найден' }, { status: 404 });
	}

	await prismaClient.$transaction(async tx => {
		await tx.orderItem.deleteMany({
			where: { orderId: id },
		});

		await tx.order.delete({
			where: { id },
		});
	});

	return NextResponse.json({ message: 'Order deleted' });
}
