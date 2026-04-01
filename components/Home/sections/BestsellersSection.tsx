'use client';

import { IconArrowRight } from '@tabler/icons-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import CatalogItems, { CatalogItemData } from '../../CatalogItems';

const BestsellersSection = () => {
	const [bestsellers, setBestsellers] = useState<CatalogItemData[]>([]);

	useEffect(() => {
		const fetchBestsellers = async () => {
			try {
				const response = await fetch('/api/products?bestsellers=true');
				if (response.ok) {
					const data = await response.json();
					const mapped = data.map(
						(item: {
							id: string;
							name: string;
							description: string;
							price: number;
							imageUrl: string;
							isNew: boolean;
							isHot: boolean;
						}) => ({
							id: item.id,
							title: item.name,
							description: item.description,
							price: item.price.toString(),
							imgUrl: item.imageUrl,
							isNew: item.isNew,
							isHot: item.isHot,
						}),
					);
					setBestsellers(mapped);
				}
			} catch {
			}
		};

		fetchBestsellers();
	}, []);

	return (
		<section className='relative'>
			<div className='container mx-auto py-12 md:py-16 px-4'>
				<div className='flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4'>
					<div className='space-y-2'>
						<h1 className='font-display font-bold text-2xl md:text-3xl'>
							Бестселлеры
						</h1>
						<p className='text-sm md:text-base text-foreground/70'>
							Самые продаваемые товары
						</p>
					</div>

					<Link
						href={'/catalog'}
						className='flex items-center gap-2 font-medium text-primary hover:underline text-sm md:text-base'
					>
						Смотреть все
						<IconArrowRight className='w-4 h-4' />
					</Link>
				</div>
				<CatalogItems className='mt-6 md:mt-8' items={bestsellers} />
			</div>
		</section>
	);
};

export default BestsellersSection;
