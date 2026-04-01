import Reviews from '@/components/Reviews';
import ReviewForm from '@/components/ReviewForm';

const ReviewsPage = () => {
	return (
		<section className='container mx-auto px-4 py-12 md:py-16'>
			<div className='mx-auto max-w-3xl text-center'>
				<h1 className='font-display text-3xl font-bold md:text-4xl'>
					Отзывы покупателей
				</h1>
				<p className='mt-3 text-sm text-foreground/70 md:text-base'>
					Все опубликованные отзывы о покупках и опыте взаимодействия с
					магазином.
				</p>
			</div>

			<div className='mt-8 md:mt-10'>
				<Reviews />
			</div>

			<div className='mt-12 md:mt-16'>
				<ReviewForm />
			</div>
		</section>
	);
};

export default ReviewsPage;
