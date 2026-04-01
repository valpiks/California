import InfoCardsList from '../InfoCardsList';

const WhyChooseUsSection = () => {
	return (
		<section className='relative'>
			<div className='container mx-auto py-12 md:py-16 px-4'>
				<div className='space-y-2 text-center flex items-center flex-col'>
					<h1 className='font-display font-bold text-2xl md:text-3xl'>
						Почему выбирают нас
					</h1>
					<p className='text-sm md:text-base text-foreground/70 max-w-[700px]'>
						Мы делаем всё возможное, чтобы ваш опыт покупок был максимально
						комфортным и выгодным
					</p>
				</div>
				<div className='mt-6 md:mt-8'>
					<InfoCardsList />
				</div>
			</div>
		</section>
	);
};

export default WhyChooseUsSection;
