import type { Address } from './profile';

export enum OrderStatus {
	PENDING = 'PENDING',
	COMPLETED = 'COMPLETED',
	CANCELLED = 'CANCELLED',
}

export enum PaymentType {
	CARD = 'CARD',
	PAYPAL = 'PAYPAL',
	BANK = 'BANK',
	CASH_ON_DELIVERY = 'CASH_ON_DELIVERY',
}

export interface OrderProduct {
	id: string;
	name: string;
	imageUrl: string;
	price: number;
}

export interface OrderItem {
	id: string;
	quantity: number;
	priceAtPurchase: number;
	product: OrderProduct;
}

export interface PaymentMethodInfo {
	id: number;
	type: PaymentType;
}

export interface Order {
	id: string;
	totalPrice: number;
	status: OrderStatus;
	createdAt: string;
	updatedAt: string;
	orderItems: OrderItem[];
	deliveryAddress?: Address;
	paymentMethod?: PaymentMethodInfo;
}
