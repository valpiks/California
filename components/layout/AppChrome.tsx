'use client';

import {
	IconBrandFacebook,
	IconBrandInstagram,
	IconBrandTelegram,
	IconClock,
	IconLocation,
	IconMail,
	IconPhone,
	IconShoppingCart,
	IconUser,
} from '@tabler/icons-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

interface AppChromeProps {
	children: ReactNode;
	userRole?: 'ADMIN' | 'USER';
}

const AppChrome = ({ children, userRole }: AppChromeProps) => {
	const pathname = usePathname();
	const isAdminRoute = pathname.startsWith('/admin');

	if (isAdminRoute) {
		return <main className='min-h-screen'>{children}</main>;
	}

	return (
		<>
			<header className='sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl'>
				<nav className='container mx-auto flex h-16 items-center justify-between px-4 lg:px-8'>
					<Link
						href='/'
						className='font-display text-lg font-bold tracking-tighter text-primary md:text-xl'
					>
						CALIFORNIA
					</Link>
					<div className='hidden items-center gap-8 md:flex'>
						<Link
							href='/catalog'
							className='text-xs font-semibold tracking-widest text-muted-foreground hover:text-primary lg:text-sm'
						>
							КАТАЛОГ
						</Link>
						<Link
							href='/about'
							className='text-xs font-semibold tracking-widest text-muted-foreground hover:text-primary lg:text-sm'
						>
							О НАС
						</Link>
					</div>
					<div className='flex items-center gap-2 md:gap-3'>
						<Link
							href='/cart'
							className='rounded-full p-1 font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary'
						>
							<IconShoppingCart className='h-5 w-5' />
						</Link>
						<Link
							href={userRole === 'ADMIN' ? '/admin/dashboard' : '/profile'}
							className='rounded-full p-1 font-medium text-muted-foreground hover:bg-primary/10 hover:text-primary'
						>
							<IconUser className='h-5 w-5' />
						</Link>
					</div>
				</nav>
			</header>
			<main className='flex-1'>{children}</main>
			<footer className='border-t border-border bg-muted/30 px-4 py-10'>
				<div className='container mx-auto'>
					<div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4'>
						<div className='space-y-4 md:col-span-2'>
							<h3 className='text-lg font-bold text-primary'>CALIFORNIA</h3>
							<p className='max-w-md text-sm leading-relaxed text-muted-foreground md:text-base'>
								Технологии для вашей жизни. Широкий выбор современной техники
								от ведущих брендов. Мы делаем технологии доступными и помогаем
								найти идеальные решения для работы и отдыха.
							</p>
							<div className='flex items-center gap-4'>
								<a
									href='http://github.com/valpiks'
									className='flex items-center gap-2 text-sm text-muted-foreground hover:text-primary'
								>
									<IconBrandFacebook className='h-4 w-4' />
									Facebook
								</a>
								<a
									href='http://github.com/valpiks'
									className='flex items-center gap-2 text-sm text-muted-foreground hover:text-primary'
								>
									<IconBrandInstagram className='h-4 w-4' />
									Instagram
								</a>
								<a
									href='http://github.com/valpiks'
									className='flex items-center gap-2 text-sm text-muted-foreground hover:text-primary'
								>
									<IconBrandTelegram className='h-4 w-4' />
									Telegram
								</a>
							</div>
						</div>
						<div className='space-y-4'>
							<h4 className='text-sm font-bold md:text-base'>Навигация</h4>
							<div className='flex flex-col gap-2'>
								<Link
									href='/catalog'
									className='text-sm text-muted-foreground hover:text-primary'
								>
									Каталог
								</Link>
								<Link
									href='/about'
									className='text-sm text-muted-foreground hover:text-primary'
								>
									О нас
								</Link>
								<Link
									href='/contact-us'
									className='text-sm text-muted-foreground hover:text-primary'
								>
									Контакты
								</Link>
								<Link
									href='/cart'
									className='text-sm text-muted-foreground hover:text-primary'
								>
									Корзина
								</Link>
								<Link
									href='/profile'
									className='text-sm text-muted-foreground hover:text-primary'
								>
									Профиль
								</Link>
							</div>
						</div>
						<div className='space-y-4'>
							<h4 className='text-sm font-bold md:text-base'>Контакты</h4>
							<div className='flex flex-col gap-2'>
								<span className='flex items-center gap-2 text-sm text-muted-foreground hover:text-primary'>
									<IconMail className='h-4 w-4' />
									hello@california.store
								</span>
								<span className='flex items-center gap-2 text-sm text-muted-foreground hover:text-primary'>
									<IconPhone className='h-4 w-4' />
									+7 (800) 555-35-35
								</span>
								<span className='flex items-center gap-2 text-sm text-muted-foreground hover:text-primary'>
									<IconLocation className='h-4 w-4' />
									Москва, ул. Технологическая, 15
								</span>
								<span className='flex items-center gap-2 text-sm text-muted-foreground hover:text-primary'>
									<IconClock className='h-4 w-4' />
									Пн-Вс: 9:00 - 21:00
								</span>
							</div>
						</div>
					</div>
					<hr className='my-10' />
					<div className='flex flex-col items-center justify-between gap-4 md:flex-row'>
						<span className='flex items-center gap-2 text-sm text-muted-foreground'>
							&copy; 2026 California. Все права защищены.
						</span>
						<div className='flex flex-wrap items-center gap-4 text-sm'>
							<a href='#' className='text-muted-foreground hover:text-primary'>
								Политика конфиденциальности
							</a>
							<a href='#' className='text-muted-foreground hover:text-primary'>
								Условия использования
							</a>
							<a href='#' className='text-muted-foreground hover:text-primary'>
								Доставка и оплата
							</a>
						</div>
					</div>
				</div>
			</footer>
		</>
	);
};

export default AppChrome;
