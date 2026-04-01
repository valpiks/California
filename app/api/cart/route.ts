import {
	getExpiredGuestCartCookieOptions,
	getGuestCartCookieOptions,
} from '@/lib/auth-service';
import { mergeGuestCartIntoUserCart } from '@/lib/cart/guestCart';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const addToCartSchema = z.object({
	productId: z.string('ID продукта обязателен'),
	quantity: z.coerce.number('Количество обязательно'),
	replaceQuantity: z.boolean().optional(),
});

const deleteFromCartSchema = z.object({
	productId: z.string('ID продукта обязателен'),
});

export async function GET(request: NextRequest) {
	const guestId = request.cookies.get('guestCartId')?.value;
	const userId = request.headers.get('x-user-id');

	if (userId) {
		if (guestId) {
			await mergeGuestCartIntoUserCart(guestId, parseInt(userId));
		}

		const carts = await prismaClient.cart.findMany({
			where: { userId: parseInt(userId) },
			include: { product: true },
		});

		const total = carts.reduce(
			(sum, item) => sum + Number(item.product.price) * item.quantity,
			0,
		);

		const response = NextResponse.json({ items: carts, total });
		if (guestId) {
			response.cookies.set('guestCartId', '', getExpiredGuestCartCookieOptions());
		}

		return response;
	}

	if (guestId) {
		const stored = await prismaClient.guestCartItem.findMany({
			where: { guestId },
			include: { product: true },
		});

		const items = stored.map(item => ({
			id: item.id,
			productId: item.productId,
			quantity: item.quantity,
			product: item.product,
		}));

		const total = items.reduce(
			(sum, item) => sum + Number(item.product.price) * item.quantity,
			0,
		);

		return NextResponse.json({ items, total });
	}

	return NextResponse.json({ items: [], total: 0 });
}

export async function POST(request: NextRequest) {
	const body = await request.json();
	const result = addToCartSchema.safeParse(body);
	const userId = request.headers.get('x-user-id');
	const cookieGuestId = request.cookies.get('guestCartId')?.value;

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const { productId, quantity, replaceQuantity } = result.data;

	if (userId) {
		const userIdNum = parseInt(userId);
		const existing = await prismaClient.cart.findUnique({
			where: {
				userId_productId: {
					userId: userIdNum,
					productId,
				},
			},
		});

		if (existing) {
			const updated = await prismaClient.cart.update({
				where: { id: existing.id },
				data: {
					quantity: replaceQuantity ? quantity : existing.quantity + quantity,
				},
				include: { product: true },
			});
			return NextResponse.json(updated, { status: 200 });
		}

		const newCart = await prismaClient.cart.create({
			data: {
				userId: userIdNum,
				productId,
				quantity,
			},
			include: { product: true },
		});
		return NextResponse.json(newCart, { status: 201 });
	}

	const guestId = cookieGuestId || crypto.randomUUID();
	const product = await prismaClient.product.findUnique({ where: { id: productId } });

	if (!product) {
		return NextResponse.json({ error: 'Product not found' }, { status: 404 });
	}

	const existingGuestCartItem = await prismaClient.guestCartItem.findUnique({
		where: {
			guestId_productId: {
				guestId,
				productId,
			},
		},
	});

	if (existingGuestCartItem) {
		const updatedGuestCartItem = await prismaClient.guestCartItem.update({
			where: { id: existingGuestCartItem.id },
			data: {
				quantity: replaceQuantity
					? quantity
					: existingGuestCartItem.quantity + quantity,
			},
		});
		const response = NextResponse.json(updatedGuestCartItem, { status: 200 });
		response.cookies.set('guestCartId', guestId, getGuestCartCookieOptions());
		return response;
	}

	const createdGuestCartItem = await prismaClient.guestCartItem.create({
		data: {
			guestId,
			productId,
			quantity,
		},
	});
	const response = NextResponse.json(createdGuestCartItem, { status: 201 });
	response.cookies.set('guestCartId', guestId, getGuestCartCookieOptions());
	return response;
}

export async function DELETE(request: NextRequest) {
	const body = await request.json();
	const result = deleteFromCartSchema.safeParse(body);
	const userId = request.headers.get('x-user-id');
	const guestId = request.cookies.get('guestCartId')?.value;

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const { productId } = result.data;

	if (userId && productId) {
		await prismaClient.cart.deleteMany({
			where: {
				userId: parseInt(userId),
				productId,
			},
		});
		return NextResponse.json({ message: 'Deleted' });
	}

	if (guestId && productId) {
		await prismaClient.guestCartItem.deleteMany({
			where: {
				guestId,
				productId,
			},
		});

		return NextResponse.json({ message: 'Deleted' });
	}

	return NextResponse.json({ error: 'Not authorized' }, { status: 401 });
}
