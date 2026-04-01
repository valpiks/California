'use client';

import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { IconSearch, IconX } from '@tabler/icons-react';

interface CatalogFiltersProps {
	filters: {
		search: string;
		sort: string;
		minPrice: string;
		maxPrice: string;
		categoryId: string;
		isNew: boolean;
		isHot: boolean;
	};
	onFilterChange: (filters: Partial<CatalogFiltersProps['filters']>) => void;
}

const sortOptions = [
	{ value: 'name', label: 'По названию (А-Я)' },
	{ value: 'name-desc', label: 'По названию (Я-А)' },
	{ value: 'price-asc', label: 'По цене: возрастание' },
	{ value: 'price-desc', label: 'По цене: убывание' },
	{ value: 'newest', label: 'Сначала новинки' },
];

const CatalogFilters = ({ filters, onFilterChange }: CatalogFiltersProps) => {
	const handleReset = () => {
		onFilterChange({
			search: '',
			sort: 'name',
			minPrice: '',
			maxPrice: '',
			categoryId: '',
			isNew: false,
			isHot: false,
		});
	};

	const hasActiveFilters =
		filters.search ||
		filters.minPrice ||
		filters.maxPrice ||
		filters.categoryId ||
		filters.isNew ||
		filters.isHot;

	return (
		<div className='flex flex-col gap-4 my-6 md:my-10'>
			<div className='flex flex-col md:flex-row gap-4 md:gap-6 lg:gap-8'>
				<div className='w-full relative flex-1'>
					<IconSearch className='absolute top-3 left-3 text-primary' />
					<Input
						id='search'
						name='search'
						type='text'
						placeholder='Поиск товаров...'
						additionalClasses='pl-12'
						value={filters.search}
						onChange={value => onFilterChange({ search: value })}
					/>
				</div>

				<div className='flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full md:w-auto'>
					<Select
						id='sort'
						name='sort'
						value={filters.sort}
						options={sortOptions}
						onChange={value => onFilterChange({ sort: value })}
						additionalClasses='w-full sm:w-72'
					/>
				</div>

				<div className='flex flex-col sm:flex-row gap-2 items-start sm:items-center'>
					<label className='text-muted-foreground text-sm md:text-base'>
						Цена:
					</label>
					<div className='flex gap-2 items-center'>
						<Input
							id='price-from'
							name='price-from'
							type='number'
							placeholder='От'
							value={filters.minPrice}
							onChange={value => onFilterChange({ minPrice: value })}
							additionalClasses='w-20 md:w-24'
						/>
						<span className='text-muted-foreground'>—</span>
						<Input
							id='price-to'
							name='price-to'
							type='number'
							placeholder='До'
							value={filters.maxPrice}
							onChange={value => onFilterChange({ maxPrice: value })}
							additionalClasses='w-20 md:w-24'
						/>
					</div>
				</div>

				<div className='flex gap-2'>
					<button
						className='px-4 py-2 bg-primary text-white rounded-2xl hover:bg-primary/90 w-full sm:w-auto'
						onClick={() => onFilterChange({ isNew: !filters.isNew })}
					>
						{filters.isNew ? '✓ Новинки' : 'Новинки'}
					</button>
					<button
						className='px-4 py-2 bg-primary text-white rounded-2xl hover:bg-primary/90 w-full sm:w-auto'
						onClick={() => onFilterChange({ isHot: !filters.isHot })}
					>
						{filters.isHot ? '✓ Хиты' : 'Хиты'}
					</button>
				</div>

				{hasActiveFilters && (
					<button
						className='px-4 py-2 border border-border rounded-2xl hover:bg-muted flex items-center gap-2 w-full sm:w-auto'
						onClick={handleReset}
					>
						<IconX className='w-4 h-4' />
						Сбросить
					</button>
				)}
			</div>
		</div>
	);
};

export default CatalogFilters;
