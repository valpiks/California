import type { Order } from '@/lib/types/order';
import { requestJson } from './client';

export const getOrders = () => requestJson<Order[]>('/api/orders');

export const cancelOrder = (orderId: string) =>
	requestJson<Order>(`/api/orders/${orderId}`, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ status: 'CANCELLED' }),
	});
