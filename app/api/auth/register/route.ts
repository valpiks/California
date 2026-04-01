import {
	getAuthCookieOptions,
	getExpiredAuthCookieOptions,
	registerUser,
} from '@/lib/auth-service';
import { mergeGuestCartIntoUserCart } from '@/lib/cart/guestCart';
import { registerInputSchema } from '@/lib/validation/auth';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
	const body = await request.json();
	const parsed = registerInputSchema.safeParse(body);

	if (!parsed.success) {
		const error = JSON.parse(parsed.error.message)[0].message;
		return NextResponse.json({ error: error }, { status: 400 });
	}

	const result = await registerUser(parsed.data);

	if ('error' in result) {
		return NextResponse.json({ error: result.error }, { status: 400 });
	}

	const guestCartId = request.cookies.get('guestCartId')?.value;
	if (guestCartId) {
		await mergeGuestCartIntoUserCart(guestCartId, result.user.id);
	}

	const response = NextResponse.json({ user: result.user }, { status: 200 });
	response.cookies.set('token', result.token, getAuthCookieOptions());
	if (guestCartId) {
		response.cookies.set('guestCartId', '', getExpiredAuthCookieOptions());
	}

	return response;
}
