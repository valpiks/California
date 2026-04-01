import prismaClient from '@/lib/prisma';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET() {
	const cookieStore = await cookies();
	const token = cookieStore.get('token')?.value;

	if (!token) {
		return NextResponse.json({ user: null }, { status: 401 });
	}

	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET || '') as {
			userId: number;
			email: string;
			role: string;
		};
		const user = await prismaClient.user.findUnique({
			where: { id: payload.userId },
			select: { id: true, name: true, email: true, phone: true, role: true },
		});

		if (!user) {
			return NextResponse.json({ user: null }, { status: 404 });
		}

		return NextResponse.json({ user }, { status: 200 });
	} catch {
		return NextResponse.json({ user: null }, { status: 401 });
	}
}
