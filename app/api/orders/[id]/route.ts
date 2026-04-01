import { requireAuth } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function PATCH(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAuth(request);

	const existingOrder = await prismaClient.order.findFirst({
		where: {
			id: id,
			userId: auth.userId,
		},
	});

	if (!existingOrder) {
		return NextResponse.json({ error: 'Заказ не найден' }, { status: 404 });
	}

	if (existingOrder.status !== 'PENDING') {
		return NextResponse.json(
			{ error: 'Можно отменить только заказы в статусе "В обработке"' },
			{ status: 400 },
		);
	}

	const order = await prismaClient.order.update({
		where: { id: id },
		data: {
			status: 'CANCELLED',
		},
	});

	return NextResponse.json(order);
}
