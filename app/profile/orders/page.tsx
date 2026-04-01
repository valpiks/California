'use client';

import OrderCard from '@/components/Profile/OrderCard';
import OrderDetailsModal from '@/components/Profile/OrderDetailsModal';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import EmptyState from '@/components/ui/EmptyState';
import Notice from '@/components/ui/Notice';
import PageLoadingState from '@/components/ui/PageLoadingState';
import { cancelOrder, getOrders } from '@/lib/api/orders';
import { Order, PaymentType } from '@/lib/types/order';
import { formatPrice as formatPriceValue } from '@/lib/utils/format';
import { IconPackage } from '@tabler/icons-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const OrdersPage = () => {
	const [orders, setOrders] = useState<Order[]>([]);
	const [loading, setLoading] = useState(true);
	const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
	const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
	const [orderToCancel, setOrderToCancel] = useState<Order | null>(null);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);

	useEffect(() => {
		void loadOrders();
	}, []);

	const loadOrders = async () => {
		try {
			setOrders(await getOrders());
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error ? error.message : 'Ошибка при загрузке заказов',
			});
		} finally {
			setLoading(false);
		}
	};

	const handleCancelOrder = async () => {
		if (!orderToCancel) {
			return;
		}

		try {
			await cancelOrder(orderToCancel.id);
			setNotice({ type: 'success', message: 'Заказ отменен' });
			setOrderToCancel(null);
			if (selectedOrder?.id === orderToCancel.id) {
				setSelectedOrder(null);
			}
			await loadOrders();
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при отмене заказа',
			});
		}
	};

	const formatPrice = (price: number) => {
		return formatPriceValue(price);
	};

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString('ru-RU', {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		});
	};

	const getPaymentTypeText = (type: PaymentType) => {
		switch (type) {
			case PaymentType.CARD:
				return 'Банковская карта';
			case PaymentType.PAYPAL:
				return 'PayPal';
			case PaymentType.BANK:
				return 'Банковский перевод';
			case PaymentType.CASH_ON_DELIVERY:
				return 'Наличными при получении';
			default:
				return type;
		}
	};

	if (loading) {
		return <PageLoadingState message='Загрузка заказов...' />;
	}

	return (
		<div className='container mx-auto py-8 px-4 max-w-4xl'>
			<div className='flex items-center justify-between mb-8'>
				<div>
					<h1 className='text-3xl font-bold mb-2'>Мои заказы</h1>
					<p className='text-muted-foreground'>
						История ваших заказов и информация о доставке
					</p>
				</div>
				<Link
					href='/catalog'
					className='flex items-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors'
				>
					<IconPackage className='w-5 h-5' />
					Продолжить покупки
				</Link>
			</div>

			{notice && (
				<div className='mb-6'>
					<Notice message={notice.message} variant={notice.type} />
				</div>
			)}

			{orders.length === 0 ? (
				<EmptyState
					icon={<IconPackage className='h-10 w-10' />}
					title='У вас пока нет заказов'
					description='Перейдите в каталог, чтобы сделать первый заказ.'
					action={
						<Link
							href='/catalog'
							className='inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary/90'
						>
							<IconPackage className='w-5 h-5' />
							Перейти в каталог
						</Link>
					}
				/>
			) : (
				<div className='space-y-4'>
					{orders.map(order => (
						<OrderCard
							key={order.id}
							order={order}
							expanded={expandedOrderId === order.id}
							formatDate={formatDate}
							formatPrice={formatPrice}
							onToggleExpand={orderId =>
								setExpandedOrderId(prev => (prev === orderId ? null : orderId))
							}
							onOpenDetails={setSelectedOrder}
							onRequestCancel={setOrderToCancel}
						/>
					))}
				</div>
			)}

			<div className='mt-8 text-center'>
				<Link href='/profile' className='text-primary font-medium hover:underline'>
					← Вернуться в профиль
				</Link>
			</div>

			<OrderDetailsModal
				order={selectedOrder}
				formatDate={formatDate}
				formatPrice={formatPrice}
				getPaymentTypeText={getPaymentTypeText}
				onClose={() => setSelectedOrder(null)}
				onRequestCancel={setOrderToCancel}
			/>

			<ConfirmDialog
				open={Boolean(orderToCancel)}
				title='Отменить заказ?'
				description='Отменить можно только заказ в обработке.'
				confirmLabel='Отменить заказ'
				variant='danger'
				onConfirm={handleCancelOrder}
				onCancel={() => setOrderToCancel(null)}
			/>
		</div>
	);
};

export default OrdersPage;
