import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const categorySchema = z.object({
	name: z
		.string()
		.min(3, 'Название категории должно содержать минимум 3 символа')
		.max(50, 'Название категории не должно превышать 50 символов'),
	description: z
		.string()
		.max(500, 'Описание не должно превышать 500 символов')
		.optional()
		.nullable(),
});

export async function GET(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const categories = await prismaClient.category.findMany({
		include: { _count: { select: { products: true } } },
	});
	return NextResponse.json(categories);
}

export async function POST(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const body = await request.json();
	const result = categorySchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const { name, description } = result.data;

	if (!name) {
		return NextResponse.json({ error: 'Name is required' }, { status: 400 });
	}

	const category = await prismaClient.category.create({
		data: { name, description },
	});

	return NextResponse.json(category, { status: 201 });
}
