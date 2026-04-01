import { useCallback, useState } from 'react';
import { requestJson, requestVoid } from '@/lib/api/client';

type AdminEntity = {
	id: string | number;
};

export function useAdminApi<T extends AdminEntity>(endpoint: string) {
	const [data, setData] = useState<T[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const fetchData = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const result = await requestJson<T[] | T>(`/api/admin${endpoint}`);
			setData(Array.isArray(result) ? result : [result]);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Error');
		} finally {
			setLoading(false);
		}
	}, [endpoint]);

	const createItem = async (item: Omit<T, 'id'>) => {
		setError(null);
		try {
			const result = await requestJson<T>(`/api/admin${endpoint}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(item),
			});
			setData(prev => [...prev, result]);
			return result;
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Error');
		}
	};

	const updateItem = async (id: string | number, item: Partial<T>) => {
		setError(null);
		try {
			const result = await requestJson<T>(`/api/admin${endpoint}/${id}`, {
				method: 'PUT',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(item),
			});
			setData(prev => prev.map(d => (d.id === result.id ? result : d)));
			return result;
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Error');
		}
	};

	const deleteItem = async (id: string | number) => {
		setError(null);
		try {
			await requestVoid(`/api/admin${endpoint}/${id}`, {
				method: 'DELETE',
			});
			setData(prev => prev.filter(d => d.id !== id));
			return true;
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Error');
			return false;
		}
	};

	return {
		data,
		loading,
		error,
		fetchData,
		createItem,
		updateItem,
		deleteItem,
	};
}
