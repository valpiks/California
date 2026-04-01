import prismaClient from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
	const users = await prismaClient.user.findMany({
		select: {
			id: true,
			email: true,
			name: true,
			role: true,
			createdAt: true,
		},
	});

	return NextResponse.json(users);
}
