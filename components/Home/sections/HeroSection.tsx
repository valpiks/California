import { IconArrowRight } from '@tabler/icons-react';
import Link from 'next/link';
import HeroScene from '../HeroScene';

const HeroSection = () => {
	return (
		<section
			className='relative overflow-visible'
			style={{ background: 'var(--hero-gradient)' }}
		>
			<div className='relative container mx-auto px-4 lg:px-8 z-10'>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center min-h-[60vh] md:min-h-[70vh]'>
					<div className='space-y-4 md:space-y-6'>
						<h1 className='text-2xl md:text-3xl lg:text-4xl font-bold font-display'>
							Технологии
							<br />
							для вашей жизни
						</h1>
						<p className='text-sm md:text-base text-foreground/70 max-w-md'>
							Широкий выбор современной техники от ведущих брендов. Всё, что
							нужно для работы, развлечений и повседневных задач
						</p>
						<Link
							href={'/catalog'}
							className='inline-flex items-center gap-2 text-white bg-primary py-2 px-4 rounded-3xl font-semibold text-sm hover:bg-primary/90'
						>
							Каталог <IconArrowRight className='w-4 h-4' />
						</Link>
					</div>
					<div
						className='relative flex justify-center lg:justify-end h-full overflow-hidden'
						style={{ height: '100%' }}
					>
						<HeroScene />
					</div>
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
