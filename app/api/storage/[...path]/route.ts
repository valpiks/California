import { getProductImageObject } from '@/lib/storage/minio';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(
	_request: NextRequest,
	{ params }: { params: Promise<{ path: string[] }> },
) {
	const { path } = await params;
	const objectName = path.join('/');

	if (!objectName) {
		return NextResponse.json({ error: 'Файл не найден' }, { status: 404 });
	}

	try {
		const file = await getProductImageObject(objectName);
		const chunks: Buffer[] = [];

		for await (const chunk of file.stream) {
			chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
		}

		const buffer = Buffer.concat(chunks);

		return new NextResponse(buffer, {
			headers: {
				'Content-Type': file.contentType,
				'Content-Length': String(buffer.length || file.size),
				'Cache-Control': 'public, max-age=31536000, immutable',
				'Last-Modified': file.lastModified.toUTCString(),
			},
		});
	} catch {
		return NextResponse.json({ error: 'Файл не найден' }, { status: 404 });
	}
}
