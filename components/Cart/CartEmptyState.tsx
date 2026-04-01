import { IconShoppingBag } from '@tabler/icons-react';
import Link from 'next/link';

const CartEmptyState = () => {
	return (
		<div className='min-h-[60vh] flex flex-col items-center justify-center gap-3 px-4'>
			<IconShoppingBag className='text-muted-foreground/30 w-12 h-12 md:w-16 md:h-16' />
			<div className='space-y-2 text-center'>
				<h2 className='font-bold text-lg md:text-xl'>Корзина пуста</h2>
				<p className='text-muted-foreground text-sm md:text-base'>
					Добавьте товары из каталога
				</p>
			</div>
			<Link
				href='/catalog'
				className='inline-flex px-4 py-2 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl text-sm md:text-base'
			>
				Перейти в каталог
			</Link>
		</div>
	);
};

export default CartEmptyState;
