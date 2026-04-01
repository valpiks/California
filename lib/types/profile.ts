export interface Address {
	id: number;
	name: string;
	street: string;
	city: string;
	postalCode: string;
	country: string;
	isDefault: boolean;
}

export interface AddressFormData {
	name: string;
	street: string;
	city: string;
	postalCode: string;
	country: string;
	isDefault: boolean;
}

export type PaymentMethodType = 'CARD' | 'CASH_ON_DELIVERY' | 'PAYPAL' | 'BANK';
export type PaymentFormType = 'card' | 'paypal' | 'bank';

export interface PaymentMethod {
	id: number;
	type: PaymentMethodType | PaymentFormType;
	cardNumber?: string;
	cardHolder?: string;
	expiryDate?: string;
	isDefault: boolean;
	email?: string;
	bankName?: string;
	accountNumber?: string;
	brand?: string;
}

export interface PaymentFormData {
	type: PaymentFormType;
	number: string;
	expiryMonth: string;
	expiryYear: string;
	email: string;
	bankName: string;
	accountNumber: string;
	isDefault: boolean;
}

export interface UserProfile {
	id: number;
	name: string;
	email: string;
	phone?: string;
	createdAt: string;
}

export interface ProfileFormData {
	name: string;
	email: string;
	phone: string;
}

export interface ProfileSummaryResponse {
	userInfo: {
		name: string;
		email: string;
	};
	userStats: {
		totalOrders: number;
		totalSpent: number | null;
		reviewsCount: number;
	};
	menuItems: {
		ordersCount: number;
	};
}
