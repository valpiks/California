import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';

interface TokenPayload {
	userId: string;
	email: string;
	role: 'ADMIN' | 'USER';
}

const publicPaths = [
	'/catalog',
	'/about',
	'/cart',
	'/contact-us',
	'/reviews',
	'/models',
];

const publicApiPaths = [
	'/api/auth/login',
	'/api/auth/register',
	'/api/cart',
	'/api/catalog',
	'/api/categories',
	'/api/contact',
	'/api/products',
	'/api/reviews',
	'/api/storage',
];

const isPathPublic = (pathname: string, pathList: string[]) => {
	return pathList.some(path => pathname === path || pathname.startsWith(`${path}/`));
};

export const proxy = (request: NextRequest) => {
	const token = request.cookies.get('token')?.value;
	const pathname = request.nextUrl.pathname;

	if (pathname === '/' || pathname === '') {
		return NextResponse.next();
	}

	if (!token && (pathname === '/login' || pathname === '/register')) {
		return NextResponse.next();
	}

	if (!token) {
		if (isPathPublic(pathname, publicPaths)) {
			return NextResponse.next();
		}

		if (isPathPublic(pathname, publicApiPaths)) {
			return NextResponse.next();
		}

		if (pathname.startsWith('/api')) {
			return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
		}
		return NextResponse.redirect(new URL('/login', request.url));
	}

	try {
		const payload = jwt.verify(token, process.env.JWT_SECRET!) as TokenPayload;

		if (pathname === '/login' || pathname === '/register') {
			return NextResponse.redirect(
				new URL(
					payload.role === 'ADMIN' ? '/admin/dashboard' : '/profile',
					request.url,
				),
			);
		}

		if (pathname.startsWith('/admin')) {
			if (payload.role !== 'ADMIN') {
				return NextResponse.redirect(new URL('/', request.url));
			}
		}

		if (pathname === '/profile' && payload.role === 'ADMIN') {
			return NextResponse.redirect(new URL('/admin/dashboard', request.url));
		}

		if (pathname.startsWith('/api/admin')) {
			if (payload.role !== 'ADMIN') {
				return NextResponse.json(
					{ error: 'Forbidden: Admin access required' },
					{ status: 403 },
				);
			}
		}

		const requestHeaders = new Headers(request.headers);
		requestHeaders.set('x-user-id', String(payload.userId));
		requestHeaders.set('x-user-role', payload.role);

		return NextResponse.next({
			request: {
				headers: requestHeaders,
			},
		});
	} catch {
		if (pathname.startsWith('/api')) {
			return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
		}
		return NextResponse.redirect(new URL('/login', request.url));
	}
};

export const config = {
	matcher: [
		'/((?!_next/static|_next/image|favicon.ico).*)',
	],
};
