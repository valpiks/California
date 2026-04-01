import { Client } from 'minio';

type MinioConfig = {
	minioEndpoint: string;
	minioBucketName: string;
	minioClient: Client;
	bucketPolicy: string;
};

let minioConfig: MinioConfig | null = null;

let ensureBucketPromise: Promise<void> | null = null;

const getMinioConfig = (): MinioConfig => {
	if (minioConfig) {
		return minioConfig;
	}

	const minioEndpoint = process.env.MINIO_ENDPOINT;
	const minioAccessKey = process.env.MINIO_ACCESS_KEY;
	const minioSecretKey = process.env.MINIO_SECRET_KEY;
	const minioBucketName = process.env.MINIO_BUCKET_NAME;

	if (!minioEndpoint || !minioAccessKey || !minioSecretKey || !minioBucketName) {
		throw new Error('MinIO environment variables are not configured');
	}

	const endpointUrl = new URL(minioEndpoint);

	minioConfig = {
		minioEndpoint,
		minioBucketName,
		minioClient: new Client({
			endPoint: endpointUrl.hostname,
			port: endpointUrl.port
				? Number.parseInt(endpointUrl.port, 10)
				: undefined,
			useSSL: endpointUrl.protocol === 'https:',
			accessKey: minioAccessKey,
			secretKey: minioSecretKey,
		}),
		bucketPolicy: JSON.stringify({
			Version: '2012-10-17',
			Statement: [
				{
					Effect: 'Allow',
					Principal: { AWS: ['*'] },
					Action: ['s3:GetObject'],
					Resource: [`arn:aws:s3:::${minioBucketName}/*`],
				},
			],
		}),
	};

	return minioConfig;
};

const ensureBucket = async () => {
	if (!ensureBucketPromise) {
		ensureBucketPromise = (async () => {
			const { minioBucketName, minioClient, bucketPolicy } = getMinioConfig();
			const bucketExists = await minioClient.bucketExists(minioBucketName);
			if (!bucketExists) {
				await minioClient.makeBucket(minioBucketName);
			}

			await minioClient.setBucketPolicy(minioBucketName, bucketPolicy);
		})();
	}

	return ensureBucketPromise;
};

const getFileExtension = (fileName: string) => {
	const normalized = fileName.trim().toLowerCase();
	const extension = normalized.includes('.')
		? normalized.split('.').pop()
		: undefined;

	if (!extension || extension.length > 10) {
		return 'jpg';
	}

	return extension.replace(/[^a-z0-9]/g, '') || 'jpg';
};

export const getMinioObjectUrl = (objectName: string) => {
	const { minioEndpoint, minioBucketName } = getMinioConfig();
	return `${minioEndpoint.replace(/\/$/, '')}/${minioBucketName}/${objectName}`;
};

export const getStorageProxyUrl = (objectName: string) => {
	return `/api/storage/${objectName}`;
};

export const uploadProductImage = async (file: File) => {
	await ensureBucket();
	const { minioBucketName, minioClient } = getMinioConfig();

	const extension = getFileExtension(file.name);
	const objectName = `products/${crypto.randomUUID()}.${extension}`;
	const buffer = Buffer.from(await file.arrayBuffer());

	await minioClient.putObject(minioBucketName, objectName, buffer, buffer.length, {
		'Content-Type': file.type || 'application/octet-stream',
	});

	return {
		objectName,
		url: getStorageProxyUrl(objectName),
	};
};

export const getObjectNameFromUrl = (url: string) => {
	const { minioEndpoint, minioBucketName } = getMinioConfig();
	const expectedPrefix = `${minioEndpoint.replace(/\/$/, '')}/${minioBucketName}/`;
	if (!url.startsWith(expectedPrefix)) {
		const proxyPrefix = '/api/storage/';
		if (url.startsWith(proxyPrefix)) {
			return url.slice(proxyPrefix.length);
		}
		return null;
	}

	return url.slice(expectedPrefix.length);
};

export const getProductImageObject = async (objectName: string) => {
	await ensureBucket();
	const { minioBucketName, minioClient } = getMinioConfig();

	const [stat, stream] = await Promise.all([
		minioClient.statObject(minioBucketName, objectName),
		minioClient.getObject(minioBucketName, objectName),
	]);

	return {
		stream,
		contentType: stat.metaData['content-type'] || 'application/octet-stream',
		size: stat.size,
		lastModified: stat.lastModified,
	};
};

export const deleteProductImageByUrl = async (url: string | null | undefined) => {
	if (!url) {
		return;
	}

	const objectName = getObjectNameFromUrl(url);
	if (!objectName) {
		return;
	}

	await ensureBucket();
	const { minioBucketName, minioClient } = getMinioConfig();
	await minioClient.removeObject(minioBucketName, objectName);
};
