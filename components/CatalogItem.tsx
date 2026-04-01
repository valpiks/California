'use client';

import { IconShoppingCart } from '@tabler/icons-react';
import Image from 'next/image';
import { useState } from 'react';
import { formatPrice } from '@/lib/utils/format';

interface CatalogItemProps {
	id?: string;
	imgUrl: string;
	title: string;
	description: string;
	price: string;
	isNew?: boolean;
	isHot?: boolean;
}

const CatalogItem = ({
	id,
	title,
	description,
	imgUrl,
	price,
	isHot,
	isNew,
}: CatalogItemProps) => {
	const [loading, setLoading] = useState(false);

	const handleAddToCart = async () => {
		if (!id) {
			return;
		}

		setLoading(true);

		try {
			const response = await fetch('/api/cart', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					productId: id,
					quantity: 1,
					replaceQuantity: false,
				}),
			});

			if (!response.ok) {
				throw new Error('Не удалось добавить товар в корзину');
			}
		} catch {
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className='relative shadow-md rounded-xl overflow-hidden bg-card hover:scale-105 duration-500'>
			{(isHot || isNew) && (
				<span className='z-10 absolute top-2 left-2 bg-primary rounded-lg text-white px-2 py-1 text-xs font-semibold'>
					{isHot ? 'Хит' : isNew ? 'Новинка' : ''}
				</span>
			)}

			<Image
				src={imgUrl}
				className='w-full h-48 md:h-56 lg:h-64 object-cover transition-transform duration-700'
				alt={title}
				width={250}
				height={300}
			/>
			<div className='p-3 md:p-4'>
				<h5 className='font-bold text-sm md:text-base'>{title}</h5>
				<p className='text-muted-foreground text-xs md:text-sm'>
					{description}
				</p>
				<div className='flex justify-between items-center mt-2 md:mt-3'>
					<p className='font-bold text-sm md:text-base'>{formatPrice(price)}</p>
					<button
						onClick={handleAddToCart}
						disabled={loading}
						className='text-white bg-primary rounded-full p-2 hover:bg-primary/90 disabled:bg-primary/60 disabled:cursor-not-allowed transition-colors'
					>
						<IconShoppingCart className='w-4 h-4' />
					</button>
				</div>
			</div>
		</div>
	);
};

export default CatalogItem;
