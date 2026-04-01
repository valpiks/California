import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) {
		return auth.error;
	}

	const messages = await prismaClient.contactMessage.findMany({
		where: {
			subject: {
				not: 'CART_ITEM',
			},
		},
		orderBy: { createdAt: 'desc' },
	});

	return NextResponse.json(messages);
}
