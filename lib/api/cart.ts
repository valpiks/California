import type { CartResponse } from '@/lib/types/cart';
import type {
	Address,
	AddressFormData,
	PaymentFormData,
	PaymentMethod,
	UserProfile,
} from '@/lib/types/profile';
import { requestJson, requestVoid } from './client';

export const getCart = () => requestJson<CartResponse>('/api/cart');

export const updateCartItem = (productId: string, quantity: number) =>
	requestJson('/api/cart', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ productId, quantity, replaceQuantity: true }),
	});

export const removeCartItem = (productId: string) =>
	requestVoid('/api/cart', {
		method: 'DELETE',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ productId }),
	});

export const createOrder = (payload: {
	deliveryAddressId: number;
	paymentMethodId: number;
	phone: string;
}) =>
	requestJson('/api/orders', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});

export const getCurrentUser = async () => {
	const response = await requestJson<{ user: UserProfile }>('/api/auth/me');
	return response.user;
};

export const getCheckoutAddresses = () =>
	requestJson<Address[]>('/api/profile/addresses');

export const getCheckoutPaymentMethods = () =>
	requestJson<PaymentMethod[]>('/api/profile/payment-methods');

export const createCheckoutAddress = (payload: AddressFormData) =>
	requestJson<Address>('/api/profile/addresses', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});

export const createCheckoutPaymentMethod = (payload: PaymentFormData) =>
	requestJson<PaymentMethod>('/api/profile/payment-methods', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});
