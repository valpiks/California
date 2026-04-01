import { requireAuth } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { PaymentType } from '@/generated/prisma/client';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const paymentMethodSelect = {
	id: true,
	type: true,
	cardNumber: true,
	cardHolder: true,
	expiryDate: true,
	isDefault: true,
	email: true,
	bankName: true,
	accountNumber: true,
} as const;

const createPaymentMethodSchema = z.object({
	type: z.string().min(1, 'Тип оплаты обязателен'),
	number: z.string().optional(),
	expiryMonth: z.string().optional(),
	expiryYear: z.string().optional(),
	email: z.string().optional(),
	bankName: z.string().optional(),
	accountNumber: z.string().optional(),
	isDefault: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
	try {
		const auth = requireAuth(request);
		if (!auth.isValid) {
			return auth.error;
		}

		const paymentMethods = await prismaClient.paymentMethod.findMany({
			where: { userId: auth.userId },
			orderBy: { isDefault: 'desc' },
			select: paymentMethodSelect,
		});

		return NextResponse.json(paymentMethods);
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}

export async function POST(request: NextRequest) {
	try {
		const auth = requireAuth(request);
		if (!auth.isValid) {
			return auth.error;
		}
		const userId = auth.userId!;

		const body = await request.json();
		const result = createPaymentMethodSchema.safeParse(body);

		if (!result.success) {
			const error = JSON.parse(result.error.message)[0].message;
			return NextResponse.json({ error: error }, { status: 400 });
		}

		const {
			type,
			number,
			expiryMonth,
			expiryYear,
			email,
			bankName,
			accountNumber,
			isDefault,
		} = result.data;

		if (isDefault) {
			await prismaClient.paymentMethod.updateMany({
				where: { userId },
				data: { isDefault: false },
			});
		}

		const paymentData: {
			userId: number;
			type: PaymentType;
			isDefault: boolean;
			cardNumber?: string;
			expiryDate?: string;
			email?: string;
			bankName?: string;
			accountNumber?: string;
		} = {
			userId,
			type: type.toUpperCase() as PaymentType,
			isDefault: isDefault || false,
		};

		if (type === 'card') {
			if (!number || !expiryMonth || !expiryYear) {
				return NextResponse.json(
					{ error: 'Для карты требуются номер и срок действия' },
					{ status: 400 },
				);
			}
			paymentData.cardNumber = number.slice(-4);
			paymentData.expiryDate = `${expiryMonth}/${expiryYear}`;
		} else if (type === 'paypal') {
			if (!email) {
				return NextResponse.json(
					{ error: 'Email обязателен для PayPal' },
					{ status: 400 },
				);
			}
			paymentData.email = email;
		} else if (type === 'bank') {
			if (!bankName || !accountNumber) {
				return NextResponse.json(
					{ error: 'Название банка и номер счета обязательны' },
					{ status: 400 },
				);
			}
			paymentData.bankName = bankName;
			paymentData.accountNumber = accountNumber.slice(-4);
		}

		const paymentMethod = await prismaClient.paymentMethod.create({
			data: paymentData,
			select: paymentMethodSelect,
		});

		return NextResponse.json(paymentMethod, { status: 201 });
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}
