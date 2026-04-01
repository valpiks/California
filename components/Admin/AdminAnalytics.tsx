'use client';

import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import AdminLoadingState from '@/components/Admin/AdminLoadingState';
import AdminStatusBadge from '@/components/Admin/AdminStatusBadge';
import { adminCardClass, adminPanelClass } from '@/components/Admin/adminStyles';
import Notice from '@/components/ui/Notice';
import { getAdminAnalytics, type AdminAnalyticsResponse } from '@/lib/api/admin';
import { formatPrice, formatNumber } from '@/lib/utils/format';
import {
	IconCurrencyRubel,
	IconPackage,
	IconShoppingCart,
	IconUsers,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';

const AdminAnalytics = () => {
	const [analytics, setAnalytics] = useState<AdminAnalyticsResponse | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchAnalytics = async () => {
			try {
				setAnalytics(await getAdminAnalytics());
			} catch (loadError) {
				setError(
					loadError instanceof Error
						? loadError.message
						: 'Не удалось загрузить аналитику',
				);
			} finally {
				setLoading(false);
			}
		};

		fetchAnalytics();
	}, []);

	if (loading) {
		return <AdminLoadingState message='Загрузка аналитики...' />;
	}

	if (!analytics) {
		return (
			<div className='py-6'>
				<Notice
					message={error || 'Ошибка при загрузке данных аналитики'}
					variant='error'
				/>
			</div>
		);
	}

	const metrics = [
		{
			label: 'Общая выручка',
			value: formatPrice(analytics.stats.totalRevenue),
			icon: <IconCurrencyRubel className='w-6 h-6' />,
		},
		{
			label: 'Заказы',
			value: formatNumber(analytics.stats.totalOrders),
			icon: <IconShoppingCart className='w-6 h-6' />,
		},
		{
			label: 'Пользователи',
			value: formatNumber(analytics.stats.totalUsers),
			icon: <IconUsers className='w-6 h-6' />,
		},
		{
			label: 'Товары в каталоге',
			value: formatNumber(analytics.stats.totalProducts),
			icon: <IconPackage className='w-6 h-6' />,
		},
	];

	return (
		<div className='space-y-6'>
			<AdminPageHeader
				title='Аналитика'
				description='Статистика продаж, пользователей и лучших товаров'
			/>

			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
				{metrics.map((metric, index) => (
					<div
						key={index}
						className={adminCardClass}
					>
						<div className='flex items-center justify-between gap-4'>
							<div>
								<p className='text-muted-foreground text-sm'>{metric.label}</p>
								<p className='text-2xl font-bold mt-2'>{metric.value}</p>
							</div>
							<div className='text-primary/60'>{metric.icon}</div>
						</div>
					</div>
				))}
			</div>

			<div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
				<div className={adminPanelClass}>
					<h3 className='text-lg font-semibold mb-4'>Последние заказы</h3>
					<div className='space-y-3'>
						{analytics.recentOrders.map(order => (
							<div
								key={order.id}
								className='flex items-center justify-between p-3 border border-border rounded-lg'
							>
								<div>
									<p className='font-medium text-sm'>{order.user.name}</p>
									<p className='text-xs text-muted-foreground'>
										{order.user.email}
									</p>
								</div>
								<div className='text-right'>
									<p className='font-medium'>
										{formatPrice(order.totalPrice)}
									</p>
									<AdminStatusBadge
										label={
											order.status === 'PENDING'
												? 'Ожидает'
												: order.status === 'COMPLETED'
													? 'Завершен'
													: 'Отменен'
										}
										tone={
											order.status === 'PENDING'
												? 'warning'
												: order.status === 'COMPLETED'
													? 'success'
													: 'danger'
										}
									/>
								</div>
							</div>
						))}
					</div>
				</div>

				<div className={adminPanelClass}>
					<h3 className='text-lg font-semibold mb-4'>Топ товаров</h3>
					<div className='space-y-3'>
						{analytics.topProducts.slice(0, 5).map(item => (
							<div
								key={item.product?.id || `${item.sold}`}
								className='flex items-center justify-between p-3 border border-border rounded-lg'
							>
								<div>
									<p className='font-medium text-sm'>
										{item.product?.name || 'Удаленный товар'}
									</p>
									<p className='text-xs text-muted-foreground'>
										{item.product
											? formatPrice(item.product.price)
											: 'Цена недоступна'}
									</p>
								</div>
								<span className='px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium'>
									{item.sold} продано
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default AdminAnalytics;
