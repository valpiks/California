import Link from 'next/link';
import { formatPrice } from '@/lib/utils/format';
import { CartItem } from './types';

interface CartSummaryProps {
	items: CartItem[];
	total: number;
	onCheckout: () => void;
}

const CartSummary = ({ items, total, onCheckout }: CartSummaryProps) => {
	return (
		<div className='bg-card border border-border rounded-lg p-6 h-fit'>
			<h2 className='font-bold text-lg mb-4'>Итого</h2>

			<div className='space-y-3 mb-6 pb-6 border-b border-border'>
				<div className='flex justify-between text-sm'>
					<span className='text-muted-foreground'>Товары:</span>
					<span className='font-medium'>
						{items.reduce((sum, item) => sum + item.quantity, 0)} шт
					</span>
				</div>
				<div className='flex justify-between text-lg font-bold'>
					<span>Сумма:</span>
					<span>{formatPrice(total)}</span>
				</div>
			</div>

			<button
				onClick={onCheckout}
				className='w-full bg-primary text-white font-bold py-2 rounded-lg hover:bg-primary/90 transition-colors mb-3'
			>
				Оформить заказ
			</button>

			<Link
				href='/catalog'
				className='w-full block text-center text-primary font-medium py-2 border border-primary rounded-lg hover:bg-primary/5 transition-colors'
			>
				Продолжить покупки
			</Link>
		</div>
	);
};

export default CartSummary;
