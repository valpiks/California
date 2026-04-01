import { NextRequest, NextResponse } from 'next/server';

export const getAuthData = (request: NextRequest) => {
	const userId = request.headers.get('x-user-id');
	const userRole = request.headers.get('x-user-role') as
		| 'ADMIN'
		| 'USER'
		| null;

	return {
		userId: userId ? parseInt(userId) : null,
		userRole,
	};
};

export const requireAuth = (request: NextRequest) => {
	const { userId, userRole } = getAuthData(request);

	if (!userId || !userRole) {
		return {
			error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
			isValid: false,
		};
	}

	return { userId, userRole, isValid: true };
};

export const requireAdmin = (request: NextRequest) => {
	const auth = requireAuth(request);

	if (!auth.isValid) {
		return {
			error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
			isValid: false,
		};
	}

	if (auth.userRole !== 'ADMIN') {
		return {
			error: NextResponse.json(
				{ error: 'Forbidden: Admin access required' },
				{ status: 403 },
			),
			isValid: false,
		};
	}

	return { userId: auth.userId, userRole: auth.userRole, isValid: true };
};
