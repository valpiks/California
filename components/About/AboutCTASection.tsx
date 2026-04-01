import Link from 'next/link';

const AboutCTASection = () => {
	return (
		<section className='container mx-auto py-8 md:py-10 px-4'>
			<div className='bg-muted/30 p-6 md:p-8 rounded-xl text-center flex flex-col gap-4 items-center'>
				<h2 className='text-2xl md:text-3xl font-bold'>
					Присоединяйтесь к тысячам довольных клиентов
				</h2>
				<p className='text-muted-foreground text-sm md:text-base'>
					Начните свое путешествие в мире технологий с California
				</p>
				<div className='flex flex-col sm:flex-row gap-4 items-center'>
					<Link
						href={'/catalog'}
						className='font-bold py-3 md:py-4 px-6 md:px-8 rounded-3xl bg-primary hover:bg-primary/90 text-white text-sm md:text-base'
					>
						Начать покупки
					</Link>
					<Link
						href={'/contact-us'}
						className='font-bold py-3 md:py-4 px-6 md:px-8 rounded-3xl hover:bg-accent border border-border text-sm md:text-base'
					>
						Связаться с нами
					</Link>
				</div>
			</div>
		</section>
	);
};

export default AboutCTASection;
