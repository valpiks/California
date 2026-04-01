'use client';

import Link from 'next/link';
import AdminLoadingState from '@/components/Admin/AdminLoadingState';
import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import { adminCardClass, adminPanelClass } from '@/components/Admin/adminStyles';
import Notice from '@/components/ui/Notice';
import { getAdminAnalytics } from '@/lib/api/admin';
import { formatPrice, formatNumber } from '@/lib/utils/format';
import {
	IconArrowRight,
	IconCurrencyRubel,
	IconPackage,
	IconShoppingCart,
	IconUsers,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { adminSections } from './adminSections';

const AdminDashboard = () => {
	const [analytics, setAnalytics] = useState<Awaited<
		ReturnType<typeof getAdminAnalytics>
	> | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const loadAnalytics = async () => {
			try {
				setAnalytics(await getAdminAnalytics());
			} catch (loadError) {
				setError(
					loadError instanceof Error
						? loadError.message
						: 'Не удалось загрузить сводку админки',
				);
			} finally {
				setLoading(false);
			}
		};

		void loadAnalytics();
	}, []);

	const metrics = analytics
		? [
				{
					title: 'Пользователи',
					value: formatNumber(analytics.stats.totalUsers),
					icon: <IconUsers className='w-6 h-6' />,
				},
				{
					title: 'Товары',
					value: formatNumber(analytics.stats.totalProducts),
					icon: <IconPackage className='w-6 h-6' />,
				},
				{
					title: 'Заказы',
					value: formatNumber(analytics.stats.totalOrders),
					icon: <IconShoppingCart className='w-6 h-6' />,
				},
				{
					title: 'Выручка',
					value: formatPrice(analytics.stats.totalRevenue),
					icon: <IconCurrencyRubel className='w-6 h-6' />,
				},
			]
		: [];

	return (
		<div className='space-y-6'>
			<AdminPageHeader
				title='Дашборд'
				description='Быстрый обзор магазина и переход к рабочим разделам'
			/>

			{error && <Notice message={error} variant='error' />}

			{loading ? (
				<AdminLoadingState message='Загрузка дашборда...' />
			) : (
				<>
					<div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6'>
						{metrics.map(metric => (
							<div
								key={metric.title}
							className={adminCardClass}
						>
								<div className='flex items-center justify-between gap-4'>
									<div>
										<p className='text-muted-foreground text-sm'>
											{metric.title}
										</p>
										<p className='text-2xl font-bold mt-2'>{metric.value}</p>
									</div>
									<div className='text-primary/70'>{metric.icon}</div>
								</div>
							</div>
						))}
					</div>

					<div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
						<div className={`xl:col-span-2 ${adminPanelClass}`}>
							<h2 className='text-xl font-bold mb-4'>Рабочие разделы</h2>
							<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
								{adminSections
									.filter(section => section.id !== 'dashboard')
									.map(section => (
										<Link
											key={section.id}
											href={section.href}
											className='group rounded-xl border border-border bg-background px-4 py-4 text-left transition-all hover:border-primary hover:bg-primary/5'
										>
											<div className='mb-3 inline-flex rounded-lg bg-primary/10 p-2 text-primary'>
												{section.icon}
											</div>
											<div className='flex items-center justify-between gap-3'>
												<div>
													<h3 className='font-semibold'>{section.label}</h3>
													<p className='text-sm text-muted-foreground'>
														{section.description}
													</p>
												</div>
												<IconArrowRight className='w-4 h-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary' />
											</div>
										</Link>
									))}
							</div>
						</div>

						<div className={adminPanelClass}>
							<h2 className='text-xl font-bold mb-4'>Последние заказы</h2>
							<div className='space-y-3'>
								{analytics?.recentOrders.length ? (
									analytics.recentOrders.map(order => (
										<div
											key={order.id}
											className='rounded-lg border border-border p-3'
										>
											<div className='flex items-center justify-between gap-3'>
												<p className='font-medium'>#{order.id.slice(0, 8)}</p>
												<span className='text-sm font-semibold'>
													{formatPrice(order.totalPrice)}
												</span>
											</div>
											<p className='mt-1 text-sm'>{order.user.name}</p>
											<p className='text-xs text-muted-foreground'>
												{order.user.email}
											</p>
										</div>
									))
								) : (
									<p className='text-sm text-muted-foreground'>
										Пока нет заказов для отображения.
									</p>
								)}
							</div>
						</div>
					</div>
				</>
			)}
		</div>
	);
};

export default AdminDashboard;
