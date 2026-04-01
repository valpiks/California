export class ApiError extends Error {
	status: number;

	constructor(message: string, status: number) {
		super(message);
		this.name = 'ApiError';
		this.status = status;
	}
}

export const extractErrorMessage = async (response: Response) => {
	try {
		const data = await response.json();
		if (data && typeof data.error === 'string') {
			return data.error;
		}
	} catch {}

	return `Ошибка запроса (${response.status})`;
};

export const requestJson = async <T>(
	input: RequestInfo | URL,
	init?: RequestInit,
) => {
	const response = await fetch(input, init);

	if (!response.ok) {
		throw new ApiError(await extractErrorMessage(response), response.status);
	}

	return (await response.json()) as T;
};

export const requestVoid = async (
	input: RequestInfo | URL,
	init?: RequestInit,
) => {
	const response = await fetch(input, init);

	if (!response.ok) {
		throw new ApiError(await extractErrorMessage(response), response.status);
	}
};
