import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const productSchema = z.object({
	name: z
		.string()
		.min(5, 'Название продукта должно содержать минимум 5 символов'),
	description: z.string(),
	price: z.number('Цена должна быть числом'),
	categoryId: z.number(),
	imageUrl: z.string().min(1, 'Изображение товара обязательно'),
	stock: z.number('Количество должно должно быть числом'),
	isNew: z.boolean(),
	isHot: z.boolean(),
});

export async function GET(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const products = await prismaClient.product.findMany({
		include: { category: true },
	});
	return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;
	const body = await request.json();
	const result = productSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const {
		name,
		description,
		price,
		categoryId,
		imageUrl,
		stock,
		isNew,
		isHot,
	} = result.data;

	const product = await prismaClient.product.create({
		data: {
			name,
			description,
			price,
			categoryId,
			imageUrl,
			stock,
			isNew,
			isHot,
		},
		include: { category: true },
	});

	return NextResponse.json(product, { status: 201 });
}
