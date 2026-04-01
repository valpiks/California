export interface CartProduct {
	id: string;
	name: string;
	price: number;
	imageUrl: string;
}

export interface CartItem {
	productId: string;
	quantity: number;
	product: CartProduct;
}

export interface CartResponse {
	items: CartItem[];
	total: number;
}
