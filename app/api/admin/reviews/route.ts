import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const reviewSchema = z.object({
	productId: z.string().optional(),
	userId: z.number().optional(),
	reviewerName: z.string().min(1, 'Имя автора обязательно'),
	email: z.email('Некорректный email'),
	profession: z.string().min(1, 'Профессия обязательна'),
	rating: z
		.number()
		.min(0, 'Рейтинг не может быть меньше 0')
		.max(5, 'Ретинг не может быть больше 5'),
	content: z.string(),
	isPublished: z.boolean(),
});

export async function GET(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const reviews = await prismaClient.review.findMany({
		include: { product: true },
		orderBy: { createdAt: 'desc' },
	});
	return NextResponse.json(reviews);
}

export async function POST(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) return auth.error;

	const body = await request.json();
	const result = reviewSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const {
		productId,
		userId,
		reviewerName,
		email,
		profession,
		rating,
		content,
		isPublished,
	} = result.data;

	const review = await prismaClient.review.create({
		data: {
			productId,
			userId,
			reviewerName,
			email,
			profession,
			rating,
			content,
			isPublished,
		},
		include: { product: true },
	});

	return NextResponse.json(review, { status: 201 });
}
