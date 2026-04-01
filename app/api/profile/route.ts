import prismaClient from '@/lib/prisma';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';

interface ProfileInfo {
	userInfo: {
		name: string;
		email: string;
	};
	userStats: {
		totalOrders: number;
		totalSpent: number | null;
		reviewsCount: number;
	};
	menuItems: {
		ordersCount: number;
	};
}

export async function GET(
	request: NextRequest,
): Promise<NextResponse<ProfileInfo> | NextResponse<{ error: string }>> {
	const token = request.cookies.get('token')?.value;

	if (!token) {
		return NextResponse.json(
			{ error: 'Пользователь не авторизован' },
			{ status: 401 },
		);
	}

	const payload = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload & {
		userId: number;
	};
	const userId =
		typeof payload.userId === 'string'
			? parseInt(payload.userId, 10)
			: payload.userId;

	const [user, orderStats, reviewCount] = await Promise.all([
		prismaClient.user.findUnique({ where: { id: userId } }),

		prismaClient.order.aggregate({
			where: {
				userId,
				status: { not: 'CANCELLED' },
			},
			_count: true,
			_sum: {
				totalPrice: true,
			},
		}),

		prismaClient.review.count({
			where: { userId },
		}),
	]);

	return NextResponse.json(
		{
			userInfo: {
				name: user?.name ?? '',
				email: user?.email ?? '',
			},
			userStats: {
				totalOrders: orderStats._count,
				totalSpent: orderStats._sum?.totalPrice
					? Number(orderStats._sum.totalPrice)
					: null,
				reviewsCount: reviewCount,
			},
			menuItems: {
				ordersCount: orderStats._count,
			},
		},
		{ status: 200 },
	);
}
