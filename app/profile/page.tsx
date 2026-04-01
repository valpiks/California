'use client';

import ProfileHeader from '@/components/Profile/ProfileHeader';
import ProfileLogout from '@/components/Profile/ProfileLogout';
import ProfileMenu from '@/components/Profile/ProfileMenu';
import ProfileStats from '@/components/Profile/ProfileStats';
import EmptyState from '@/components/ui/EmptyState';
import Notice from '@/components/ui/Notice';
import PageLoadingState from '@/components/ui/PageLoadingState';
import { getProfileSummary } from '@/lib/api/profile';
import type { ProfileSummaryResponse } from '@/lib/types/profile';
import { formatPrice, formatNumber } from '@/lib/utils/format';
import {
	IconCreditCard,
	IconLock,
	IconMapPin,
	IconShoppingBag,
	IconUser,
} from '@tabler/icons-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface Stat {
	value: string;
	label: string;
}

interface MenuItem {
	icon: React.ReactNode;
	title: string;
	description: string;
	badge?: number;
	action: { type: 'link'; href: string };
}

interface UserInfo {
	name: string;
	email: string;
}

const Profile = () => {
	const [user, setUser] = useState<UserInfo | null>(null);
	const [stats, setStats] = useState<Stat[]>([]);
	const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
	const [loading, setLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	useEffect(() => {
		const fetchProfile = async () => {
			try {
				const data: ProfileSummaryResponse = await getProfileSummary();
				setUser(data.userInfo);
				setStats([
					{
						value: formatNumber(data.userStats.totalOrders),
						label: 'Заказов',
					},
					{
						value: formatPrice(data.userStats.totalSpent || 0),
						label: 'Потрачено',
					},
					{
						value: formatNumber(data.userStats.reviewsCount),
						label: 'Отзывов',
					},
				]);
				setMenuItems([
					{
						icon: <IconShoppingBag className='w-10 h-10' />,
						title: 'Мои заказы',
						description: 'История покупок и статус заказов',
						badge: data.menuItems.ordersCount,
						action: { type: 'link' as const, href: '/profile/orders' },
					},
					{
						icon: <IconMapPin className='w-10 h-10' />,
						title: 'Адреса доставки',
						description: 'Управление адресами доставки',
						action: { type: 'link' as const, href: '/profile/addresses' },
					},
					{
						icon: <IconCreditCard className='w-10 h-10' />,
						title: 'Способы оплаты',
						description: 'Управление картами и платежами',
						action: {
							type: 'link' as const,
							href: '/profile/payment-methods',
						},
					},
					{
						icon: <IconUser className='w-10 h-10' />,
						title: 'Личная информация',
						description: 'Изменить имя, email и телефон',
						action: { type: 'link' as const, href: '/profile/personal-info' },
					},
				]);
			} catch (error) {
				setErrorMessage(
					error instanceof Error ? error.message : 'Ошибка при загрузке профиля',
				);
			} finally {
				setLoading(false);
			}
		};

		fetchProfile();
	}, []);

	if (loading) {
		return <PageLoadingState fullScreen message='Загрузка профиля...' />;
	}

	if (!user) {
		return (
			<div className='px-4 py-12'>
				<EmptyState
					icon={<IconLock className='h-8 w-8' />}
					title='Вы не авторизованы'
					description='Войдите в аккаунт, чтобы открыть профиль и управлять данными.'
					action={
						<Link
							href='/login'
							className='inline-flex rounded-lg bg-primary px-4 py-2 font-medium text-white hover:bg-primary/90'
						>
							Перейти ко входу
						</Link>
					}
				/>
			</div>
		);
	}

	return (
		<div className='bg-gradient-to-br from-primary/5 to-secondary/5'>
			<div className='container mx-auto space-y-8 px-4 py-20'>
				{errorMessage && <Notice message={errorMessage} variant='error' />}
				<ProfileHeader name={user.name} email={user.email} />

				{stats.length > 0 && <ProfileStats stats={stats} />}

				<ProfileMenu items={menuItems} />

				<ProfileLogout />
			</div>
		</div>
	);
};

export default Profile;
