import Reviews from '../../Reviews';

const ReviewsSection = () => {
	return (
		<section className='relative bg-muted/30'>
			<div className='container mx-auto py-12 md:py-16 px-4'>
				<div className='flex flex-col items-center gap-3 md:gap-2 text-center'>
					<h1 className='font-display font-bold text-2xl md:text-3xl'>
						Отзывы наших клиентов
					</h1>
					<p className='text-sm md:text-base text-foreground/70'>
						Что говорят о нас те, кто уже сделал покупку
					</p>
				</div>
				<div className='mt-6 md:mt-8'>
					<Reviews limit={3} showMoreLink />
				</div>
			</div>
		</section>
	);
};

export default ReviewsSection;
