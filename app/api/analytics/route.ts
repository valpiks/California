import prismaClient from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
	const [totalUsers, totalOrders, totalProducts, totalRevenue, recentOrders] =
		await Promise.all([
			prismaClient.user.count(),
			prismaClient.order.count(),
			prismaClient.product.count(),
			prismaClient.order.aggregate({
				_sum: {
					totalPrice: true,
				},
			}),
			prismaClient.order.findMany({
				take: 5,
				orderBy: { createdAt: 'desc' },
				include: { user: true },
			}),
		]);

	const topProducts = await prismaClient.orderItem.groupBy({
		by: ['productId'],
		_count: {
			id: true,
		},
		orderBy: {
			_count: {
				id: 'desc',
			},
		},
		take: 5,
	});

	const topProductsWithDetails = await Promise.all(
		topProducts.map(async item => {
			const product = await prismaClient.product.findUnique({
				where: { id: item.productId },
			});
			return {
				product,
				sold: item._count.id,
			};
		}),
	);

	return NextResponse.json({
		stats: {
			totalUsers,
			totalOrders,
			totalProducts,
			totalRevenue: totalRevenue._sum.totalPrice || 0,
		},
		recentOrders,
		topProducts: topProductsWithDetails,
	});
}
