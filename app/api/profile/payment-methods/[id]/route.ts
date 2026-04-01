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

const updatePaymentMethodSchema = z.object({
	type: z.string().min(1, 'Тип оплаты обязателен'),
	cardNumber: z.string().optional(),
	cardHolder: z.string().optional(),
	expiryMonth: z.string().optional(),
	expiryYear: z.string().optional(),
	email: z.string().optional(),
	bankName: z.string().optional(),
	accountNumber: z.string().optional(),
	isDefault: z.boolean().optional(),
});

export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	try {
		const auth = requireAuth(request);
		if (!auth.isValid) {
			return auth.error;
		}
		const userId = auth.userId!;

		const paymentMethodId = parseInt(id, 10);
		const body = await request.json();
		const result = updatePaymentMethodSchema.safeParse(body);

		if (!result.success) {
			const error = JSON.parse(result.error.message)[0].message;
			return NextResponse.json({ error: error }, { status: 400 });
		}

		const {
			type,
			cardNumber,
			cardHolder,
			expiryMonth,
			expiryYear,
			email,
			bankName,
			accountNumber,
			isDefault,
		} = result.data;

		const existingPaymentMethod = await prismaClient.paymentMethod.findFirst({
			where: { id: paymentMethodId, userId },
		});

		if (!existingPaymentMethod) {
			return NextResponse.json(
				{ error: 'Способ оплаты не найден' },
				{ status: 404 },
			);
		}

		if (isDefault) {
			await prismaClient.paymentMethod.updateMany({
				where: { userId },
				data: { isDefault: false },
			});
		}

		const updateData: {
			type: PaymentType;
			cardNumber?: string | null;
			cardHolder?: string | null;
			expiryDate?: string | null;
			email?: string | null;
			bankName?: string | null;
			accountNumber?: string | null;
			isDefault?: boolean;
		} = {
			type: type.toUpperCase() as PaymentType,
			isDefault,
		};

		if (type === 'card') {
			if (!existingPaymentMethod.cardNumber && !cardNumber) {
				return NextResponse.json(
					{ error: 'Для карты требуется номер' },
					{ status: 400 },
				);
			}

			if (!expiryMonth || !expiryYear) {
				return NextResponse.json(
					{ error: 'Для карты требуется срок действия' },
					{ status: 400 },
				);
			}

			updateData.cardNumber = cardNumber
				? cardNumber.slice(-4)
				: existingPaymentMethod.cardNumber;
			updateData.cardHolder = cardHolder ?? existingPaymentMethod.cardHolder;
			updateData.expiryDate = `${expiryMonth}/${expiryYear}`;
			updateData.email = null;
			updateData.bankName = null;
			updateData.accountNumber = null;
		} else if (type === 'paypal') {
			if (!email) {
				return NextResponse.json(
					{ error: 'Email обязателен для PayPal' },
					{ status: 400 },
				);
			}

			updateData.cardNumber = null;
			updateData.cardHolder = null;
			updateData.expiryDate = null;
			updateData.email = email;
			updateData.bankName = null;
			updateData.accountNumber = null;
		} else if (type === 'bank') {
			if (!bankName || !accountNumber) {
				return NextResponse.json(
					{ error: 'Название банка и номер счета обязательны' },
					{ status: 400 },
				);
			}

			updateData.cardNumber = null;
			updateData.cardHolder = null;
			updateData.expiryDate = null;
			updateData.email = null;
			updateData.bankName = bankName;
			updateData.accountNumber = accountNumber.slice(-4);
		}

		const updatedPaymentMethod = await prismaClient.paymentMethod.update({
			where: { id: paymentMethodId },
			data: updateData,
			select: paymentMethodSelect,
		});

		return NextResponse.json(updatedPaymentMethod);
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	try {
		const auth = requireAuth(request);
		if (!auth.isValid) {
			return auth.error;
		}
		const userId = auth.userId!;

		const paymentMethodId = parseInt(id, 10);

		const existingPaymentMethod = await prismaClient.paymentMethod.findFirst({
			where: { id: paymentMethodId, userId },
		});

		if (!existingPaymentMethod) {
			return NextResponse.json(
				{ error: 'Способ оплаты не найден' },
				{ status: 404 },
			);
		}

		await prismaClient.paymentMethod.delete({
			where: { id: paymentMethodId },
		});

		return NextResponse.json({ message: 'Способ оплаты удален' });
	} catch {
		return NextResponse.json(
			{ error: 'Внутренняя ошибка сервера' },
			{ status: 500 },
		);
	}
}
