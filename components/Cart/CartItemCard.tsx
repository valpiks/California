import { IconMinus, IconPlus, IconTrash } from '@tabler/icons-react';
import { formatPrice } from '@/lib/utils/format';
import Image from 'next/image';
import { CartItem } from './types';

interface CartItemCardProps {
	item: CartItem;
	onDecrease: (productId: string, quantity: number) => void;
	onIncrease: (productId: string, quantity: number) => void;
	onRemove: (productId: string) => void;
}

const CartItemCard = ({
	item,
	onDecrease,
	onIncrease,
	onRemove,
}: CartItemCardProps) => {
	return (
		<div className='bg-card border border-border rounded-lg p-4 flex gap-4'>
			<div className='w-20 h-20 md:w-24 md:h-24 flex-shrink-0 bg-muted rounded-lg overflow-hidden relative'>
				<Image
					src={item.product.imageUrl}
					alt={item.product.name}
					fill
					className='object-cover'
				/>
			</div>

			<div className='flex-1 flex flex-col justify-between'>
				<div>
					<h3 className='font-bold text-sm md:text-base'>{item.product.name}</h3>
					<p className='text-primary font-bold text-sm md:text-base mt-1'>
						{formatPrice(item.product.price)}
					</p>
				</div>

				<div className='flex items-center gap-2'>
					<button
						onClick={() => onDecrease(item.productId, item.quantity - 1)}
						className='p-1 hover:bg-muted rounded transition-colors'
					>
						<IconMinus className='w-4 h-4' />
					</button>
					<span className='px-3 py-1 bg-muted rounded text-sm font-medium'>
						{item.quantity}
					</span>
					<button
						onClick={() => onIncrease(item.productId, item.quantity + 1)}
						className='p-1 hover:bg-muted rounded transition-colors'
					>
						<IconPlus className='w-4 h-4' />
					</button>
				</div>
			</div>

			<button
				onClick={() => onRemove(item.productId)}
				className='text-red-600 hover:text-red-700 p-2'
				title='Удалить товар'
			>
				<IconTrash className='w-5 h-5' />
			</button>
		</div>
	);
};

export default CartItemCard;
