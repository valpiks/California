import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const updateReviewSchema = z
	.object({
		rating: z.coerce.number().optional(),
		content: z.string().optional(),
		isPublished: z.boolean().optional(),
	})
	.refine(data => Object.keys(data).length > 0, {
		message: 'Нужно передать хотя бы одно поле для обновления',
	});

export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const body = await request.json();
	const result = updateReviewSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}
	const { rating, content, isPublished } = result.data;

	const review = await prismaClient.review.update({
		where: { id: id },
		data: { rating, content, isPublished },
		include: { product: true },
	});

	return NextResponse.json(review);
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;
	await prismaClient.review.delete({
		where: { id: id },
	});

	return NextResponse.json({ message: 'Review deleted' });
}
