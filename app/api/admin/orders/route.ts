import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const orders = await prismaClient.order.findMany({
		include: {
			user: { select: { id: true, name: true, email: true } },
			orderItems: {
				include: { product: { select: { id: true, name: true, price: true } } },
			},
		},
		orderBy: { createdAt: 'desc' },
	});
	return NextResponse.json(orders);
}
