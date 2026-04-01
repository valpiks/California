import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const createProductSchema = z.object({
	categoryId: z.coerce.number('Категория обязательна').int('Категория обязательна'),
	name: z.string().min(1, 'Название обязательно'),
	description: z.string().min(1, 'Описание обязательно'),
	price: z.coerce.number('Цена должна быть числом'),
	imageUrl: z.string().min(1, 'URL изображения обязателен'),
	stock: z.coerce.number('Количество должно быть числом').int(),
	isNew: z.boolean().optional(),
	isHot: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
	const { searchParams } = new URL(request.url);
	const bestsellers = searchParams.get('bestsellers') === 'true';
	const category = searchParams.get('category');
	const search = searchParams.get('search');
	const minPrice = searchParams.get('minPrice');
	const maxPrice = searchParams.get('maxPrice');
	const sort = searchParams.get('sort') || 'name';

	const where: Record<string, unknown> = { status: 'active' };

	if (bestsellers) {
		where.isHot = true;
	}

	if (category) {
		where.category = { name: category };
	}

	if (search) {
		where.name = { contains: search, mode: 'insensitive' };
	}

	if (minPrice || maxPrice) {
		where.price = {};
		const priceFilter = where.price as Record<string, number>;
		if (minPrice) priceFilter.gte = parseFloat(minPrice);
		if (maxPrice) priceFilter.lte = parseFloat(maxPrice);
	}

	const products = await prismaClient.product.findMany({
		where,
		include: { category: true },
		orderBy: sort === 'price' ? { price: 'asc' } : { name: 'asc' },
	});

	return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
	const body = await request.json();
	const result = createProductSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const { categoryId, name, description, price, imageUrl, stock, isNew, isHot } =
		result.data;

	const product = await prismaClient.product.create({
		data: {
			categoryId,
			name,
			description,
			price,
			imageUrl,
			stock,
			isNew: isNew || false,
			isHot: isHot || false,
		},
		include: { category: true },
	});

	return NextResponse.json(product, { status: 201 });
}
