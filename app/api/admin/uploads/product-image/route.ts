import { requireAdmin } from '@/lib/auth';
import { uploadProductImage } from '@/lib/storage/minio';
import { NextRequest, NextResponse } from 'next/server';

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export async function POST(request: NextRequest) {
	const auth = requireAdmin(request);
	if (!auth.isValid) {
		return auth.error;
	}

	const formData = await request.formData();
	const file = formData.get('file');

	if (!(file instanceof File)) {
		return NextResponse.json(
			{ error: 'Файл изображения обязателен' },
			{ status: 400 },
		);
	}

	if (!file.type.startsWith('image/')) {
		return NextResponse.json(
			{ error: 'Можно загружать только изображения' },
			{ status: 400 },
		);
	}

	if (file.size > MAX_FILE_SIZE) {
		return NextResponse.json(
			{ error: 'Размер изображения не должен превышать 5 МБ' },
			{ status: 400 },
		);
	}

	const uploadedImage = await uploadProductImage(file);

	return NextResponse.json(uploadedImage, { status: 201 });
}
