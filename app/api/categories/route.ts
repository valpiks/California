import prismaClient from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
	try {
		const categories = await prismaClient.category.findMany({
			select: {
				id: true,
				name: true,
				description: true,
				_count: {
					select: {
						products: {
							where: {
								status: 'active',
							},
						},
					},
				},
			},
			orderBy: {
				name: 'asc',
			},
		});

		return NextResponse.json(categories);
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}
