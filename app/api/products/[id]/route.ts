import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const updateProductSchema = z.object({
	categoryId: z.coerce.number().int().optional(),
	name: z.string().optional(),
	description: z.string().optional(),
	price: z.coerce.number().optional(),
	imageUrl: z.string().optional(),
	stock: z.coerce.number().int().optional(),
	isNew: z.boolean().optional(),
	isHot: z.boolean().optional(),
	status: z.string().optional(),
});

export async function GET(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const product = await prismaClient.product.findUnique({
		where: { id: id },
		include: { category: true, reviews: true },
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
	const body = await request.json();
	const result = updateProductSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const {
		categoryId,
		name,
		description,
		price,
		imageUrl,
		stock,
		isNew,
		isHot,
		status,
	} = result.data;

	const product = await prismaClient.product.update({
		where: { id: id },
		data: {
			categoryId,
			name,
			description,
			price,
			imageUrl,
			stock,
			isNew,
			isHot,
			status,
		},
		include: { category: true },
	});

	return NextResponse.json(product);
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	await prismaClient.product.delete({
		where: { id: id },
	});

	return NextResponse.json({ message: 'Product deleted' });
}
