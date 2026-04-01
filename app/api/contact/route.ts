import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const contactMessageSchema = z.object({
	name: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
	email: z.string().email('Неверный email'),
	subject: z.string().min(3, 'Тема должна содержать минимум 3 символа'),
	message: z.string().min(10, 'Сообщение должно содержать минимум 10 символов'),
});

export async function POST(request: NextRequest) {
	const body = await request.json();
	const result = contactMessageSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error }, { status: 400 });
	}

	const message = await prismaClient.contactMessage.create({
		data: result.data,
		select: {
			id: true,
			name: true,
			email: true,
			subject: true,
			message: true,
			createdAt: true,
		},
	});

	return NextResponse.json(message, { status: 201 });
}
