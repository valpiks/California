import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { deleteProductImageByUrl } from '@/lib/storage/minio';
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

export async function GET(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;
	const product = await prismaClient.product.findUnique({
		where: { id: id },
		include: { category: true },
	});

	if (!product) {
		return NextResponse.json({ error: 'Product not found' }, { status: 404 });
	}

	return NextResponse.json(product);
}

export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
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

	const existingProduct = await prismaClient.product.findUnique({
		where: { id: id },
		select: { imageUrl: true },
	});

	const product = await prismaClient.product.update({
		where: { id: id },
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

	if (existingProduct?.imageUrl && existingProduct.imageUrl !== imageUrl) {
		await deleteProductImageByUrl(existingProduct.imageUrl).catch(() => undefined);
	}

	return NextResponse.json(product);
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const existingProduct = await prismaClient.product.findUnique({
		where: { id },
		select: {
			id: true,
			imageUrl: true,
			_count: {
				select: {
					orderItems: true,
				},
			},
		},
	});

	if (!existingProduct) {
		return NextResponse.json({ error: 'Товар не найден' }, { status: 404 });
	}

	if (existingProduct._count.orderItems > 0) {
		return NextResponse.json(
			{
				error:
					'Нельзя удалить товар, который уже используется в заказах. Сначала скрой его из каталога.',
			},
			{ status: 409 },
		);
	}

	await prismaClient.$transaction(async tx => {
		await tx.cart.deleteMany({
			where: { productId: id },
		});

		await tx.review.deleteMany({
			where: { productId: id },
		});

		await tx.product.delete({
			where: { id },
		});
	});

	await deleteProductImageByUrl(existingProduct.imageUrl).catch(() => undefined);

	return NextResponse.json({ message: 'Product deleted' });
}
