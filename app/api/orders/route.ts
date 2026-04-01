import { requireAuth } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const createOrderSchema = z.object({
	deliveryAddressId: z.coerce
		.number('Адрес доставки обязателен')
		.int('Адрес доставки обязателен'),
	paymentMethodId: z.coerce
		.number('Способ оплаты обязателен')
		.int('Способ оплаты обязателен'),
	phone: z.string().min(1, 'Телефон обязателен'),
});

export async function GET(request: NextRequest) {
	const auth = requireAuth(request);
	if (!auth.isValid) {
		return auth.error;
	}

	const orders = await prismaClient.order.findMany({
		where: { userId: auth.userId, status: { not: 'CANCELLED' } },
		select: {
			id: true,
			totalPrice: true,
			status: true,
			createdAt: true,
			orderItems: {
				select: {
					quantity: true,
					priceAtPurchase: true,
					product: {
						select: {
							id: true,
							name: true,
							imageUrl: true,
						},
					},
				},
			},
			paymentMethod: {
				select: {
					type: true,
				},
			},
			deliveryAddress: {
				select: {
					name: true,
					street: true,
					city: true,
					postalCode: true,
				},
			},
		},
		orderBy: { createdAt: 'desc' },
	});

	return NextResponse.json(orders);
}

export async function POST(request: NextRequest) {
	try {
		const auth = requireAuth(request);
		if (!auth.isValid) {
			return auth.error;
		}

		const user = await prismaClient.user.findUnique({
			where: { id: auth.userId },
		});

		if (!user) {
			return NextResponse.json(
				{ error: 'Пользователь не найден' },
				{ status: 404 },
			);
		}

		const body = await request.json();
		const parsedBody = createOrderSchema.safeParse(body);

		if (!parsedBody.success) {
			const error = JSON.parse(parsedBody.error.message)[0].message;
			return NextResponse.json({ error: error }, { status: 400 });
		}
		const { deliveryAddressId, paymentMethodId, phone } = parsedBody.data;

		const [address, paymentMethod, cartItems] = await Promise.all([
			prismaClient.address.findFirst({
				where: { id: deliveryAddressId, userId: user.id },
			}),
			prismaClient.paymentMethod.findFirst({
				where: { id: paymentMethodId, userId: user.id },
			}),
			prismaClient.cart.findMany({
				where: { userId: user.id },
				include: { product: true },
			}),
		]);

		if (!address) {
			return NextResponse.json(
				{ error: 'Адрес доставки не найден' },
				{ status: 404 },
			);
		}

		if (!paymentMethod) {
			return NextResponse.json(
				{ error: 'Способ оплаты не найден' },
				{ status: 404 },
			);
		}

		if (cartItems.length === 0) {
			return NextResponse.json({ error: 'Корзина пуста' }, { status: 400 });
		}

		const totalPrice = cartItems.reduce(
			(sum, item) => sum + Number(item.product.price) * item.quantity,
			0,
		);

		const createdOrder = await prismaClient.$transaction(async tx => {
			const order = await tx.order.create({
				data: {
					userId: user.id,
					deliveryAddressId,
					paymentMethodId,
					totalPrice,
				},
			});

			const orderItems = cartItems.map(item => ({
				orderId: order.id,
				productId: item.productId,
				quantity: item.quantity,
				priceAtPurchase: item.product.price,
			}));

			await tx.orderItem.createMany({
				data: orderItems,
			});

			await tx.cart.deleteMany({
				where: { userId: user.id },
			});

			if (phone !== user.phone) {
				await tx.user.update({
					where: { id: user.id },
					data: { phone },
				});
			}

			return order;
		});

		return NextResponse.json(createdOrder, { status: 201 });
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}
