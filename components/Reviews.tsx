'use client';

import EmptyState from '@/components/ui/EmptyState';
import PageLoadingState from '@/components/ui/PageLoadingState';
import { IconArrowRight, IconMessageCircle } from '@tabler/icons-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Review from './Review';

interface ReviewItem {
	id: string;
	content: string;
	profession: string;
	reviewerName: string;
	rating: number;
}

interface ReviewsProps {
	limit?: number;
	showMoreLink?: boolean;
}

const Reviews = ({ limit, showMoreLink = false }: ReviewsProps) => {
	const [reviews, setReviews] = useState<ReviewItem[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchReviews = async () => {
			try {
				const query = limit ? `?limit=${limit}` : '';
				const response = await fetch(`/api/reviews${query}`);
				if (response.ok) {
					const data = await response.json();
					setReviews(data);
				}
			} catch {
			} finally {
				setLoading(false);
			}
		};

		void fetchReviews();
	}, [limit]);

	if (loading) {
		return <PageLoadingState message='Загрузка отзывов...' />;
	}

	if (reviews.length === 0) {
		return (
			<EmptyState
				icon={<IconMessageCircle className='h-10 w-10' />}
				title='Отзывы пока не добавлены'
				description='Здесь появятся отзывы покупателей после первых публикаций.'
			/>
		);
	}

	return (
		<div className='space-y-8'>
			<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-10'>
				{reviews.map(item => (
					<Review
						key={item.id}
						content={item.content}
						profession={item.profession}
						reviewerName={item.reviewerName}
						starRating={item.rating}
					/>
				))}
			</div>

			{showMoreLink && (
				<div className='flex justify-center'>
					<Link
						href='/reviews'
						className='inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary'
					>
						Смотреть все отзывы
						<IconArrowRight className='h-4 w-4' />
					</Link>
				</div>
			)}
		</div>
	);
};

export default Reviews;
