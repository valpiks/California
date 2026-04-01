'use client';

import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import AdminEmptyState from '@/components/Admin/AdminEmptyState';
import AdminLoadingState from '@/components/Admin/AdminLoadingState';
import AdminStatusBadge from '@/components/Admin/AdminStatusBadge';
import {
	adminCardClass,
	adminDangerButtonClass,
	adminEditButtonClass,
	adminSecondaryButtonClass,
} from '@/components/Admin/adminStyles';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Notice from '@/components/ui/Notice';
import { useAdminApi } from '@/lib/useAdminApi';
import { IconCheck, IconMessage, IconTrash } from '@tabler/icons-react';
import { useCallback, useEffect, useState } from 'react';

interface Review {
	id: string;
	productId?: string | null;
	userId?: number | null;
	rating: number;
	content: string;
	isPublished: boolean;
	reviewerName: string;
	email: string;
	profession: string;
	createdAt: string;
	product?: { name: string };
}

const AdminReviews = () => {
	const {
		data: reviews,
		fetchData,
		updateItem,
		deleteItem,
		loading,
		error,
	} = useAdminApi<Review>('/reviews');
	const [filter, setFilter] = useState<'all' | 'published' | 'unpublished'>(
		'all',
	);
	const [reviewToDelete, setReviewToDelete] = useState<Review | null>(null);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);

	const memoizedFetchData = useCallback(() => {
		void fetchData();
	}, [fetchData]);

	useEffect(() => {
		memoizedFetchData();
	}, [memoizedFetchData]);

	const filteredReviews = reviews.filter(review => {
		if (filter === 'published') return review.isPublished;
		if (filter === 'unpublished') return !review.isPublished;
		return true;
	});

	const handlePublish = async (review: Review) => {
		const response = await updateItem(review.id, {
			isPublished: !review.isPublished,
		});

		if (response) {
			setNotice({
				type: 'success',
				message: review.isPublished ? 'Отзыв скрыт' : 'Отзыв опубликован',
			});
		}
	};

	const handleDelete = async () => {
		if (!reviewToDelete) {
			return;
		}

		const isDeleted = await deleteItem(reviewToDelete.id);
		if (isDeleted) {
			setNotice({ type: 'success', message: 'Отзыв удален' });
			setReviewToDelete(null);
		}
	};

	return (
		<div className='space-y-6'>
			<div className='space-y-4'>
				<AdminPageHeader
					title='Отзывы'
					description='Модерация пользовательских отзывов и публикаций'
				/>
				<div className='flex gap-2'>
					{(['all', 'published', 'unpublished'] as const).map(currentFilter => (
						<button
							key={currentFilter}
							onClick={() => setFilter(currentFilter)}
							className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${
								filter === currentFilter
									? 'bg-primary text-white'
									: adminSecondaryButtonClass
							}`}
						>
							{currentFilter === 'all'
								? 'Все'
								: currentFilter === 'published'
									? 'Опубликованы'
									: 'Не опубликованы'}
						</button>
					))}
				</div>
			</div>

			{notice && <Notice message={notice.message} variant={notice.type} />}
			{error && <Notice message={error} variant='error' />}

			{loading ? (
				<AdminLoadingState message='Загрузка отзывов...' />
			) : filteredReviews.length === 0 ? (
				<AdminEmptyState
					icon={<IconMessage className='h-8 w-8' />}
					title='Отзывы не найдены'
					description='Попробуй изменить фильтр или дождаться новых отзывов.'
				/>
			) : (
				<div className='space-y-4'>
					{filteredReviews.map(review => (
						<div
							key={review.id}
							className={adminCardClass}
						>
							<div className='mb-3 flex justify-between items-start gap-4'>
								<div>
									<h3 className='font-bold'>
										{review.product?.name || 'Общий отзыв о магазине'}
									</h3>
									<p className='mt-1 text-sm text-muted-foreground'>
										{review.reviewerName} • {review.profession}
									</p>
									<p className='text-xs text-muted-foreground'>
										{review.email} •{' '}
										{new Date(review.createdAt).toLocaleString('ru-RU')}
									</p>
									<div className='flex items-center gap-1 mt-1'>
										{[...Array(5)].map((_, i) => (
											<span
												key={i}
												className={
													i < review.rating ? 'text-yellow-500' : 'text-gray-300'
												}
											>
												★
											</span>
										))}
									</div>
								</div>
								<AdminStatusBadge
									label={review.isPublished ? 'Опубликовано' : 'Черновик'}
									tone={review.isPublished ? 'success' : 'neutral'}
								/>
							</div>
							<p className='text-sm text-muted-foreground mb-4'>
								{review.content}
							</p>
							<div className='flex gap-2'>
								<button
									onClick={() => handlePublish(review)}
									className={adminEditButtonClass}
								>
									<IconCheck className='w-4 h-4' />
									{review.isPublished ? 'Скрыть' : 'Опубликовать'}
								</button>
								<button
									onClick={() => setReviewToDelete(review)}
									className={adminDangerButtonClass}
								>
									<IconTrash className='w-4 h-4' />
									Удалить
								</button>
							</div>
						</div>
					))}
				</div>
			)}

			<ConfirmDialog
				open={Boolean(reviewToDelete)}
				title='Удалить отзыв?'
				description='Удаленный отзыв нельзя будет восстановить.'
				confirmLabel='Удалить'
				variant='danger'
				onConfirm={handleDelete}
				onCancel={() => setReviewToDelete(null)}
			/>
		</div>
	);
};

export default AdminReviews;
