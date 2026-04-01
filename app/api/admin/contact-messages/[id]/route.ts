import { requireAdmin } from '@/lib/auth';
import prismaClient from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const updateContactMessageSchema = z
	.object({
		isRead: z.boolean().optional(),
		adminReply: z
			.string()
			.min(5, 'Ответ должен содержать минимум 5 символов')
			.optional(),
	})
	.refine(data => Object.keys(data).length > 0, {
		message: 'Нужно передать хотя бы одно поле для обновления',
	});

export async function PUT(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) {
		return auth.error;
	}

	const body = await request.json();
	const result = updateContactMessageSchema.safeParse(body);

	if (!result.success) {
		const error = JSON.parse(result.error.message)[0].message;
		return NextResponse.json({ error }, { status: 400 });
	}

	const updatedMessage = await prismaClient.contactMessage.update({
		where: { id },
		data: {
			...result.data,
			repliedAt: result.data.adminReply ? new Date() : undefined,
			isRead:
				typeof result.data.isRead === 'boolean'
					? result.data.isRead
					: result.data.adminReply
						? true
						: undefined,
		},
	});

	return NextResponse.json(updatedMessage);
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: Promise<{ id: string }> },
) {
	const { id } = await params;
	const auth = requireAdmin(request);
	if (!auth.isValid) {
		return auth.error;
	}

	await prismaClient.contactMessage.delete({
		where: { id },
	});

	return NextResponse.json({ message: 'Сообщение удалено' });
}
