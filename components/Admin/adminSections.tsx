import type { ReactNode } from 'react';
import {
	IconChartBar,
	IconLayoutDashboard,
	IconMessage,
	IconMail,
	IconPackage,
	IconShoppingCart,
	IconTag,
	IconUsers,
} from '@tabler/icons-react';

export type AdminSection =
	| 'dashboard'
	| 'products'
	| 'categories'
	| 'reviews'
	| 'contactMessages'
	| 'users'
	| 'orders'
	| 'analytics';

export const adminSections: Array<{
	id: AdminSection;
	label: string;
	description: string;
	href: string;
	icon: ReactNode;
}> = [
	{
		id: 'dashboard',
		label: 'Дашборд',
		description: 'Общий обзор магазина',
		href: '/admin/dashboard',
		icon: <IconLayoutDashboard className='w-5 h-5' />,
	},
	{
		id: 'products',
		label: 'Товары',
		description: 'Каталог и остатки',
		href: '/admin/products',
		icon: <IconPackage className='w-5 h-5' />,
	},
	{
		id: 'categories',
		label: 'Категории',
		description: 'Структура каталога',
		href: '/admin/categories',
		icon: <IconTag className='w-5 h-5' />,
	},
	{
		id: 'reviews',
		label: 'Отзывы',
		description: 'Публикация и модерация',
		href: '/admin/reviews',
		icon: <IconMessage className='w-5 h-5' />,
	},
	{
		id: 'contactMessages',
		label: 'Сообщения',
		description: 'Форма связи и обращения',
		href: '/admin/contact-messages',
		icon: <IconMail className='w-5 h-5' />,
	},
	{
		id: 'users',
		label: 'Пользователи',
		description: 'Роли и удаление',
		href: '/admin/users',
		icon: <IconUsers className='w-5 h-5' />,
	},
	{
		id: 'orders',
		label: 'Заказы',
		description: 'Статусы и состав',
		href: '/admin/orders',
		icon: <IconShoppingCart className='w-5 h-5' />,
	},
	{
		id: 'analytics',
		label: 'Аналитика',
		description: 'Продажи и лучшие товары',
		href: '/admin/analytics',
		icon: <IconChartBar className='w-5 h-5' />,
	},
];
