import prismaClient from '@/lib/prisma';
import { LoginInput, RegisterInput } from '@/lib/validation/auth';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export type SafeUser = {
	id: number;
	name: string;
	email: string;
	role: 'ADMIN' | 'USER';
	phone?: string | null;
};

type AuthSuccessResult = {
	success: true;
	user: SafeUser;
	token: string;
};

type AuthErrorResult = {
	error: string;
};

export type AuthResult = AuthSuccessResult | AuthErrorResult;

const signAuthToken = (user: Pick<SafeUser, 'id' | 'email' | 'role'>) => {
	return jwt.sign(
		{
			userId: user.id,
			email: user.email,
			role: user.role,
		},
		process.env.JWT_SECRET!,
		{ expiresIn: '7d' },
	);
};

const shouldUseSecureCookies = () => {
	const secureCookieEnv = process.env.COOKIE_SECURE;

	if (secureCookieEnv === 'true') {
		return true;
	}

	if (secureCookieEnv === 'false') {
		return false;
	}

	return process.env.NODE_ENV === 'production';
};

const getBaseCookieOptions = () => ({
	path: '/',
	sameSite: 'lax' as const,
	secure: shouldUseSecureCookies(),
});

export const getAuthCookieOptions = () => ({
	...getBaseCookieOptions(),
	httpOnly: true,
	maxAge: 60 * 60 * 24 * 7,
});

export const getExpiredAuthCookieOptions = () => ({
	...getBaseCookieOptions(),
	httpOnly: true,
	maxAge: 0,
});

export const getGuestCartCookieOptions = () => ({
	...getBaseCookieOptions(),
	httpOnly: true,
	maxAge: 30 * 24 * 60 * 60,
});

export const getExpiredGuestCartCookieOptions = () => ({
	...getBaseCookieOptions(),
	httpOnly: true,
	maxAge: 0,
});

export const registerUser = async (
	input: RegisterInput,
): Promise<AuthResult> => {
	try {
		const existingUser = await prismaClient.user.findUnique({
			where: { email: input.email },
		});

		if (existingUser) {
			return { error: 'Пользователь с таким email уже существует' };
		}

		const hashedPassword = await bcrypt.hash(input.password, 10);

		const user = await prismaClient.user.create({
			data: {
				name: input.name,
				email: input.email,
				password: hashedPassword,
			},
			select: {
				id: true,
				name: true,
				email: true,
				role: true,
				phone: true,
			},
		});

		return {
			success: true,
			user,
			token: signAuthToken(user),
		};
	} catch {
		return { error: 'Ошибка регистрации' };
	}
};

export const loginUser = async (input: LoginInput): Promise<AuthResult> => {
	const existingUser = await prismaClient.user.findUnique({
		where: { email: input.email },
		select: {
			id: true,
			name: true,
			email: true,
			password: true,
			role: true,
			phone: true,
		},
	});

	if (!existingUser) {
		return { error: 'Пользователь не найден' };
	}

	const isPasswordValid = await bcrypt.compare(
		input.password,
		existingUser.password,
	);

	if (!isPasswordValid) {
		return { error: 'Неправильный пароль' };
	}

	return {
		success: true,
		token: signAuthToken(existingUser),
		user: {
			id: existingUser.id,
			name: existingUser.name,
			email: existingUser.email,
			role: existingUser.role,
			phone: existingUser.phone,
		},
	};
};
