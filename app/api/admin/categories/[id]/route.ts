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

export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const body = await request.json();
	const result = categorySchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const { name, description } = result.data;

	const category = await prismaClient.category.update({
		where: { id: parseInt(id) },
		data: { name, description },
	});

	return NextResponse.json(category);
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const categoryId = parseInt(id);

	if (Number.isNaN(categoryId)) {
		return NextResponse.json(
			{ error: 'Некорректный идентификатор категории' },
			{ status: 400 },
		);
	}

	const existingCategory = await prismaClient.category.findUnique({
		where: { id: categoryId },
		select: {
			id: true,
			_count: {
				select: {
					products: true,
				},
			},
		},
	});

	if (!existingCategory) {
		return NextResponse.json({ error: 'Категория не найдена' }, { status: 404 });
	}

	if (existingCategory._count.products > 0) {
		return NextResponse.json(
			{
				error:
					'Нельзя удалить категорию, пока в ней есть товары. Сначала перенеси или удали товары.',
			},
			{ status: 409 },
		);
	}

	await prismaClient.category.delete({
		where: { id: categoryId },
	});

	return NextResponse.json({ message: 'Category deleted' });
}
