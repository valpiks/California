import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const users = await prismaClient.user.findMany({
		select: {
			id: true,
			name: true,
			email: true,
			role: true,
			createdAt: true,
			_count: { select: { orders: true, reviews: true } },
		},
	});
	return NextResponse.json(users);
}
