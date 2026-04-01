import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const createReviewSchema = z.object({
	productId: z.string().optional(),
	reviewerName: z.string().min(2, 'Имя обязательно'),
	email: z.string().email('Email обязателен'),
	profession: z.string().min(2, 'Профессия обязательна'),
	content: z.string().min(20, 'Текст отзыва должен содержать минимум 20 символов'),
	rating: z.coerce
		.number('Рейтинг должен быть числом')
		.min(1, 'Рейтинг должен быть не меньше 1')
		.max(5, 'Рейтинг должен быть не больше 5'),
});

export async function GET(request: NextRequest) {
	const searchParams = request.nextUrl.searchParams;
	const limit = searchParams.get('limit');
	const take = limit ? Number.parseInt(limit, 10) : undefined;

	const reviews = await prismaClient.review.findMany({
		where: { isPublished: true },
		include: { product: true },
		orderBy: { createdAt: 'desc' },
		...(take && take > 0 ? { take } : {}),
	});

	return NextResponse.json(reviews);
}

export async function POST(request: NextRequest) {
	const body = await request.json();
	const result = createReviewSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const { productId, reviewerName, email, profession, content, rating } =
		result.data;

	if (productId) {
		const product = await prismaClient.product.findUnique({
			where: { id: productId },
			select: { id: true },
		});

		if (!product) {
			return NextResponse.json({ error: 'Товар не найден' }, { status: 404 });
		}
	}

	const review = await prismaClient.review.create({
		data: {
			productId,
			reviewerName,
			email,
			profession,
			content,
			rating,
			isPublished: false,
		},
		include: { product: true },
	});

	return NextResponse.json(review, { status: 201 });
}
