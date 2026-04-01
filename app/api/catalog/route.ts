import prismaClient from '@/lib/prisma';
import { Prisma } from '@/generated/prisma/client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
	try {
		const searchParams = request.nextUrl.searchParams;
		const search = searchParams.get('search') || '';
		const sort = searchParams.get('sort') || 'name';
		const minPrice = searchParams.get('minPrice');
		const maxPrice = searchParams.get('maxPrice');
		const categoryId = searchParams.get('categoryId');
		const page = parseInt(searchParams.get('page') || '1');
		const limit = parseInt(searchParams.get('limit') || '12');
		const isNew = searchParams.get('isNew') === 'true';
		const isHot = searchParams.get('isHot') === 'true';

		const where: Prisma.ProductWhereInput = {
			status: 'active',
		};

		if (search) {
			where.name = {
				contains: search,
				mode: 'insensitive',
			};
		}

		if (minPrice || maxPrice) {
			where.price = {};
			if (minPrice) where.price.gte = parseFloat(minPrice);
			if (maxPrice) where.price.lte = parseFloat(maxPrice);
		}

		if (categoryId) {
			where.categoryId = parseInt(categoryId);
		}

		if (isNew) {
			where.isNew = true;
		}

		if (isHot) {
			where.isHot = true;
		}

		let orderBy: Prisma.ProductOrderByWithRelationInput = {};
		switch (sort) {
			case 'price-asc':
				orderBy = { price: 'asc' };
				break;
			case 'price-desc':
				orderBy = { price: 'desc' };
				break;
			case 'name-desc':
				orderBy = { name: 'desc' };
				break;
			case 'newest':
				orderBy = { createdAt: 'desc' };
				break;
			default:
				orderBy = { name: 'asc' };
		}

		const total = await prismaClient.product.count({ where });

		const products = await prismaClient.product.findMany({
			where,
			orderBy,
			skip: (page - 1) * limit,
			take: limit,
			select: {
				id: true,
				name: true,
				description: true,
				price: true,
				imageUrl: true,
				isNew: true,
				isHot: true,
				stock: true,
				category: {
					select: {
						id: true,
						name: true,
					},
				},
			},
		});

		const formattedProducts = products.map(product => ({
			id: product.id,
			title: product.name,
			description: product.description,
			price: product.price.toString(),
			imgUrl: product.imageUrl,
			isNew: product.isNew,
			isHot: product.isHot,
			category: product.category?.name,
			categoryId: product.category?.id,
			stock: product.stock,
		}));

		return NextResponse.json({
			products: formattedProducts,
			pagination: {
				page,
				limit,
				total,
				totalPages: Math.ceil(total / limit),
				hasMore: page * limit < total,
			},
		});
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}
