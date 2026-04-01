'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NotFound = () => {
	const pathName = usePathname();

	return (
		<div className='bg-gradient-to-br from-primary/20 to-secondary/10 p-4 flex justify-center items-center min-h-[calc(100vh-8rem)]'>
			<div className='bg-card shadow-md rounded-lg p-6 md:p-8 space-y-4 text-center max-w-md w-full'>
				<h1 className='text-3xl md:text-4xl lg:text-5xl font-bold text-primary'>
					404
				</h1>
				<div className='space-y-2'>
					<p className='text-muted-foreground text-base md:text-lg'>
						Страница не найдена
					</p>
					<p className='text-muted-foreground text-sm md:text-base'>
						Мы не смогли найти адрес{' '}
						<span className='text-primary font-bold break-all'>{pathName}</span>
					</p>
				</div>
				<Link
					href={'/'}
					className='block font-bold text-white bg-primary hover:bg-primary/90 rounded-lg px-4 md:px-6 py-2 md:py-3 text-sm md:text-base'
				>
					Вернуться на главную
				</Link>
			</div>
		</div>
	);
};

export default NotFound;
