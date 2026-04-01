const MissionSection = () => {
	return (
		<section className='py-20 px-4 container mx-auto'>
			<div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10'>
				<div className='space-y-6'>
					<h2 className='font-bold text-2xl md:text-3xl'>Наша миссия</h2>
					<p className='text-muted-foreground font-medium max-w-lg text-sm md:text-base'>
						Мы верим, что технологии должны быть доступны каждому. California
						объединяет лучшие бренды и предлагает тщательно отобранные продукты,
						которые делают вашу жизнь лучше.
					</p>
					<p className='text-muted-foreground font-medium max-w-lg text-sm md:text-base'>
						С 2015 года мы помогаем тысячам клиентов найти идеальные гаджеты для
						работы, учебы и отдыха. Наша команда экспертов тщательно тестирует
						каждую новинку и отбирает только лучшее.
					</p>
				</div>
				<div className='grid grid-cols-2 gap-4 md:gap-6 p-6 md:p-10 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10'>
					<div className='space-y-1 text-center'>
						<h3 className='font-bold text-primary text-2xl md:text-3xl'>
							50,000+
						</h3>
						<p className='text-muted-foreground text-xs md:text-sm'>
							Довольных клиентов
						</p>
					</div>
					<div className='space-y-1 text-center'>
						<h3 className='font-bold text-primary text-2xl md:text-3xl'>
							8 лет
						</h3>
						<p className='text-muted-foreground text-xs md:text-sm'>На рынке</p>
					</div>
					<div className='space-y-1 text-center'>
						<h3 className='font-bold text-primary text-2xl md:text-3xl'>98%</h3>
						<p className='text-muted-foreground text-xs md:text-sm'>
							Положительных отзывов
						</p>
					</div>
					<div className='space-y-1 text-center'>
						<h3 className='font-bold text-primary text-2xl md:text-3xl'>
							24/7
						</h3>
						<p className='text-muted-foreground text-xs md:text-sm'>
							Поддержка
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default MissionSection;
