import type {
	Address,
	AddressFormData,
	PaymentFormData,
	PaymentMethod,
	ProfileSummaryResponse,
	UserProfile,
} from '@/lib/types/profile';
import { requestJson, requestVoid } from './client';

export const getProfileSummary = () =>
	requestJson<ProfileSummaryResponse>('/api/profile');

export const getProfile = () => requestJson<UserProfile>('/api/profile/me');

export const updateProfile = (payload: {
	name: string;
	email: string;
	phone: string;
}) =>
	requestJson<UserProfile>('/api/profile/me', {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});

export const getAddresses = () => requestJson<Address[]>('/api/profile/addresses');

export const createAddress = (payload: AddressFormData) =>
	requestJson<Address>('/api/profile/addresses', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});

export const updateAddress = (id: number, payload: AddressFormData) =>
	requestJson<Address>(`/api/profile/addresses/${id}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});

export const deleteAddress = (id: number) =>
	requestVoid(`/api/profile/addresses/${id}`, {
		method: 'DELETE',
	});

export const getPaymentMethods = () =>
	requestJson<PaymentMethod[]>('/api/profile/payment-methods');

export const createPaymentMethod = (payload: PaymentFormData) =>
	requestJson<PaymentMethod>('/api/profile/payment-methods', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});

export const updatePaymentMethod = (id: number, payload: PaymentFormData) =>
	requestJson<PaymentMethod>(`/api/profile/payment-methods/${id}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload),
	});

export const deletePaymentMethod = (id: number) =>
	requestVoid(`/api/profile/payment-methods/${id}`, {
		method: 'DELETE',
	});
