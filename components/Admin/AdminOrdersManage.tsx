'use client';

import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import AdminEmptyState from '@/components/Admin/AdminEmptyState';
import AdminLoadingState from '@/components/Admin/AdminLoadingState';
import AdminStatusBadge from '@/components/Admin/AdminStatusBadge';
import {
	adminDangerButtonClass,
	adminPanelClass,
	adminSecondaryButtonClass,
} from '@/components/Admin/adminStyles';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Notice from '@/components/ui/Notice';
import { useAdminApi } from '@/lib/useAdminApi';
import { formatPrice } from '@/lib/utils/format';
import { IconShoppingCart, IconTrash } from '@tabler/icons-react';
import { useCallback, useEffect, useState } from 'react';

interface OrderItem {
	id: string;
	quantity: number;
	product: { name: string; price: number };
}

interface Order {
	id: string;
	user: { name: string; email: string };
	status: 'PENDING' | 'COMPLETED' | 'CANCELLED';
	totalPrice: number;
	orderItems: OrderItem[];
	createdAt: string;
}

const statusOptions = ['PENDING', 'COMPLETED', 'CANCELLED'] as const;

const AdminOrders = () => {
	const {
		data: orders,
		fetchData,
		updateItem,
		deleteItem,
		loading,
		error,
	} = useAdminApi<Order>('/orders');
	const [expandedId, setExpandedId] = useState<string | null>(null);
	const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);

	const memoizedFetchData = useCallback(() => {
		void fetchData();
	}, [fetchData]);

	useEffect(() => {
		memoizedFetchData();
	}, [memoizedFetchData]);

	const handleStatusChange = async (
		orderId: string,
		newStatus: Order['status'],
	) => {
		const response = await updateItem(orderId, { status: newStatus });
		if (response) {
			setNotice({ type: 'success', message: 'Статус заказа обновлен' });
		}
	};

	const getStatusColor = (status: Order['status']) => {
		switch (status) {
			case 'PENDING':
				return 'warning';
			case 'COMPLETED':
				return 'success';
			case 'CANCELLED':
				return 'danger';
			default:
				return 'neutral';
		}
	};

	const getStatusLabel = (status: Order['status']) => {
		switch (status) {
			case 'PENDING':
				return 'В ожидании';
			case 'COMPLETED':
				return 'Завершен';
			case 'CANCELLED':
				return 'Отменен';
		}
	};

	const handleDelete = async () => {
		if (!orderToDelete) {
			return;
		}

		const isDeleted = await deleteItem(orderToDelete.id);
		if (isDeleted) {
			setNotice({ type: 'success', message: 'Заказ удален' });
			setOrderToDelete(null);
		}
	};

	return (
		<div className='space-y-6'>
			<AdminPageHeader
				title={`Заказы (${orders.length})`}
				description='Просмотр состава заказа и управление статусами'
			/>

			{notice && <Notice message={notice.message} variant={notice.type} />}
			{error && <Notice message={error} variant='error' />}

			{loading ? (
				<AdminLoadingState message='Загрузка заказов...' />
			) : orders.length === 0 ? (
				<AdminEmptyState
					icon={<IconShoppingCart className='h-8 w-8' />}
					title='Заказов пока нет'
					description='Когда появятся заказы, они отобразятся здесь.'
				/>
			) : (
				<div className='space-y-4'>
					{orders.map(order => (
						<div
							key={order.id}
							className={adminPanelClass}
						>
							<div
								className='cursor-pointer p-4 hover:bg-muted/50'
								onClick={() =>
									setExpandedId(expandedId === order.id ? null : order.id)
								}
							>
								<div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
									<div className='flex-1'>
										<div className='font-bold'>Заказ #{order.id.slice(0, 8)}</div>
										<div className='text-sm text-muted-foreground'>
											{order.user.name} ({order.user.email})
										</div>
										<div className='mt-1 text-sm font-medium'>
											{formatPrice(order.totalPrice)}
										</div>
									</div>
									<div className='flex items-center gap-3'>
										<AdminStatusBadge
											label={getStatusLabel(order.status)}
											tone={getStatusColor(order.status)}
										/>
										<span className='text-muted-foreground text-sm'>
											{new Date(order.createdAt).toLocaleDateString('ru-RU')}
										</span>
									</div>
								</div>
							</div>

							{expandedId === order.id && (
								<div className='border-t border-border p-4 space-y-4'>
									<div>
										<h4 className='font-bold mb-2'>Товары</h4>
										<div className='space-y-2'>
											{order.orderItems.map(item => (
												<div
													key={item.id}
													className='flex justify-between rounded bg-muted/30 p-2 text-sm'
												>
													<span>
														{item.product.name} x {item.quantity}
													</span>
													<span className='font-medium'>
														{formatPrice(item.product.price * item.quantity)}
													</span>
												</div>
											))}
										</div>
									</div>

									<div className='space-y-2'>
										<label className='text-sm font-medium'>Изменить статус</label>
										<div className='flex flex-wrap gap-2'>
											{statusOptions.map(status => (
												<button
													key={status}
													onClick={() => handleStatusChange(order.id, status)}
													className={`rounded-xl px-3 py-2.5 text-sm font-semibold ${
														order.status === status
															? 'bg-primary text-white'
															: adminSecondaryButtonClass
													}`}
												>
													{getStatusLabel(status)}
												</button>
											))}
										</div>
									</div>

									<div className='border-t border-border pt-2'>
										<button
											onClick={() => setOrderToDelete(order)}
											className={adminDangerButtonClass}
										>
											<IconTrash className='w-4 h-4' />
											Удалить заказ
										</button>
									</div>
								</div>
							)}
						</div>
					))}
				</div>
			)}

			<ConfirmDialog
				open={Boolean(orderToDelete)}
				title='Удалить заказ?'
				description='Это действие лучше использовать только для тестовых записей.'
				confirmLabel='Удалить'
				variant='danger'
				onConfirm={handleDelete}
				onCancel={() => setOrderToDelete(null)}
			/>
		</div>
	);
};

export default AdminOrders;
