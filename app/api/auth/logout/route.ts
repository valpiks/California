import { getExpiredAuthCookieOptions } from '@/lib/auth-service';
import { NextResponse } from 'next/server';

export async function POST() {
	const response = NextResponse.json({ success: true });
	response.cookies.set('token', '', getExpiredAuthCookieOptions());

	return response;
}
