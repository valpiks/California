import Link from 'next/link';

const JoinUsSection = () => {
	return (
		<section className='relative'>
			<div className='container mx-auto py-8 md:py-10 px-4'>
				<div
					className='flex flex-col items-center space-y-4 py-8 md:py-10 px-4 rounded-lg'
					style={{ background: 'var(--hero-gradient)' }}
				>
					<div className='space-y-2 text-center flex items-center flex-col'>
						<h1 className='font-display font-bold text-2xl md:text-3xl'>
							Присоединяйтесь к нам
						</h1>
						<p className='text-sm md:text-base text-foreground/70 max-w-[450px]'>
							Создайте аккаунт и получите доступ к эксклюзивным предложениям
						</p>
					</div>
					<Link
						href={'/register'}
						className='block font-semibold text-white bg-primary rounded-3xl px-4 py-2 text-sm md:text-base'
					>
						Создать аккаунт
					</Link>
				</div>
			</div>
		</section>
	);
};

export default JoinUsSection;
