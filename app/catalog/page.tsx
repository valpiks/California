'use client';

import CatalogFilters from '@/components/Catalog/CatalogFilters';
import CatalogHeader from '@/components/Catalog/CatalogHeader';
import CatalogItems, { CatalogItemData } from '@/components/CatalogItems';
import EmptyState from '@/components/ui/EmptyState';
import PageLoadingState from '@/components/ui/PageLoadingState';
import { IconSearchOff } from '@tabler/icons-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

interface Category {
	id: number;
	name: string;
	description: string | null;
	_count: {
		products: number;
	};
}
interface CatalogResponse {
	products: CatalogItemData[];
	pagination: {
		page: number;
		limit: number;
		total: number;
		totalPages: number;
		hasMore: boolean;
	};
}

const Catalog = () => {
	const router = useRouter();
	const searchParams = useSearchParams();

	const [loading, setLoading] = useState(true);
	const [products, setProducts] = useState<CatalogItemData[]>([]);
	const [categories, setCategories] = useState<Category[]>([]);
	const [pagination, setPagination] = useState({
		page: 1,
		limit: 12,
		total: 0,
		totalPages: 0,
		hasMore: false,
	});

	const [filters, setFilters] = useState({
		search: searchParams.get('search') || '',
		sort: searchParams.get('sort') || 'name',
		minPrice: searchParams.get('minPrice') || '',
		maxPrice: searchParams.get('maxPrice') || '',
		categoryId: searchParams.get('categoryId') || '',
		isNew: searchParams.get('isNew') === 'true',
		isHot: searchParams.get('isHot') === 'true',
	});

	useEffect(() => {
		const fetchCategories = async () => {
			try {
				const response = await fetch('/api/categories');
				if (response.ok) {
					const data = await response.json();
					setCategories(data);
				}
			} catch (error) {
				void error;
			}
		};
		fetchCategories();
	}, []);

	const fetchCatalog = useCallback(async () => {
		setLoading(true);
		try {
			const params = new URLSearchParams();
			if (filters.search) params.append('search', filters.search);
			if (filters.sort) params.append('sort', filters.sort);
			if (filters.minPrice) params.append('minPrice', filters.minPrice);
			if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
			if (filters.categoryId) params.append('categoryId', filters.categoryId);
			if (filters.isNew) params.append('isNew', 'true');
			if (filters.isHot) params.append('isHot', 'true');
			params.append('page', pagination.page.toString());
			params.append('limit', pagination.limit.toString());

			const response = await fetch(`/api/catalog?${params.toString()}`);
			if (response.ok) {
				const data: CatalogResponse = await response.json();
				setProducts(data.products);
				setPagination(prev => ({
					...prev,
					total: data.pagination.total,
					totalPages: data.pagination.totalPages,
					hasMore: data.pagination.hasMore,
				}));
			}
		} catch (error) {
			void error;
		} finally {
			setLoading(false);
		}
	}, [filters, pagination.limit, pagination.page]);

	useEffect(() => {
		fetchCatalog();
	}, [fetchCatalog]);

	useEffect(() => {
		const params = new URLSearchParams();
		if (filters.search) params.append('search', filters.search);
		if (filters.sort) params.append('sort', filters.sort);
		if (filters.minPrice) params.append('minPrice', filters.minPrice);
		if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
		if (filters.categoryId) params.append('categoryId', filters.categoryId);
		if (filters.isNew) params.append('isNew', 'true');
		if (filters.isHot) params.append('isHot', 'true');

		const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
		router.replace(newUrl, { scroll: false });
	}, [filters, router]);

	const handleFilterChange = (newFilters: Partial<typeof filters>) => {
		setFilters(prev => ({ ...prev, ...newFilters }));
		setPagination(prev => ({ ...prev, page: 1 }));
	};

	const handlePageChange = (newPage: number) => {
		setPagination(prev => ({ ...prev, page: newPage }));
		window.scrollTo({ top: 0, behavior: 'smooth' });
	};

	const handleCategoryClick = (categoryId: string) => {
		if (filters.categoryId === categoryId) {
			handleFilterChange({ categoryId: '' });
		} else {
			handleFilterChange({ categoryId });
		}
	};

	return (
		<div className='container mx-auto py-16 px-4'>
			<CatalogHeader />

			<CatalogFilters filters={filters} onFilterChange={handleFilterChange} />

			<div className='flex gap-2 mb-2 flex-wrap'>
				<button
					onClick={() => handleCategoryClick('')}
					className={`rounded-3xl py-1 px-3 inline-flex font-semibold cursor-pointer transition-colors ${
						!filters.categoryId
							? 'text-white bg-primary'
							: 'text-primary bg-accent/50 hover:bg-accent'
					}`}
				>
					Все
				</button>
				{categories.map(category => (
					<button
						key={category.id}
						onClick={() => handleCategoryClick(category.id.toString())}
						className={`rounded-3xl py-1 px-3 inline-flex font-semibold cursor-pointer transition-colors ${
							filters.categoryId === category.id.toString()
								? 'text-white bg-primary'
								: 'text-primary bg-accent/50 hover:bg-accent'
						}`}
					>
						{category.name}
						{category._count.products > 0 && (
							<span className='ml-1 text-xs opacity-70'>
								({category._count.products})
							</span>
						)}
					</button>
				))}
			</div>

			<span className='text-muted-foreground'>
				Найдено товаров: {pagination.total}
			</span>

			<div className='py-12'>
				{loading ? (
					<PageLoadingState message='Загрузка каталога...' />
				) : products.length === 0 ? (
					<EmptyState
						icon={<IconSearchOff className='h-10 w-10' />}
						title='Товары не найдены'
						description='Попробуйте изменить фильтры или строку поиска.'
					/>
				) : (
					<>
						<CatalogItems items={products} />

						{pagination.totalPages > 1 && (
							<div className='flex justify-center gap-2 mt-8'>
								<button
									onClick={() => handlePageChange(pagination.page - 1)}
									disabled={pagination.page === 1}
									className='px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted'
								>
									Назад
								</button>

								{Array.from(
									{ length: Math.min(5, pagination.totalPages) },
									(_, i) => {
										let pageNum;
										if (pagination.totalPages <= 5) {
											pageNum = i + 1;
										} else if (pagination.page <= 3) {
											pageNum = i + 1;
										} else if (pagination.page >= pagination.totalPages - 2) {
											pageNum = pagination.totalPages - 4 + i;
										} else {
											pageNum = pagination.page - 2 + i;
										}

										return (
											<button
												key={pageNum}
												onClick={() => handlePageChange(pageNum)}
												className={`px-4 py-2 border rounded-lg hover:bg-muted ${
													pagination.page === pageNum
														? 'bg-primary text-white hover:bg-primary/90'
														: ''
												}`}
											>
												{pageNum}
											</button>
										);
									},
								)}

								<button
									onClick={() => handlePageChange(pagination.page + 1)}
									disabled={!pagination.hasMore}
									className='px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-muted'
								>
									Вперед
								</button>
							</div>
						)}
					</>
				)}
			</div>
		</div>
	);
};

export default Catalog;
