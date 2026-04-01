import { IconPackage, IconTruck, IconX } from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import type { Order, PaymentType } from '@/lib/types/order';
import OrderStatusBadge, {
	getOrderStatusIcon,
} from './OrderStatusBadge';

interface OrderDetailsModalProps {
	order: Order | null;
	formatDate: (dateString: string) => string;
	formatPrice: (price: number) => string;
	getPaymentTypeText: (type: PaymentType) => string;
	onClose: () => void;
	onRequestCancel: (order: Order) => void;
}

const OrderDetailsModal = ({
	order,
	formatDate,
	formatPrice,
	getPaymentTypeText,
	onClose,
	onRequestCancel,
}: OrderDetailsModalProps) => {
	if (!order) {
		return null;
	}

	return (
		<div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm'>
			<div className='max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-card shadow-xl'>
				<div className='sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between'>
					<h2 className='text-xl font-bold'>Детали заказа</h2>
					<button
						onClick={onClose}
						className='p-2 hover:bg-muted rounded-lg transition-colors'
					>
						<IconX className='w-5 h-5' />
					</button>
				</div>

				<div className='p-6 space-y-6'>
					<div className='grid grid-cols-2 gap-4'>
						<div>
							<p className='text-sm text-muted-foreground mb-1'>Номер заказа</p>
							<p className='font-medium'>#{order.id}</p>
						</div>
						<div>
							<p className='text-sm text-muted-foreground mb-1'>Статус заказа</p>
							<div className='flex items-center gap-2'>
								{getOrderStatusIcon(order.status)}
								<OrderStatusBadge status={order.status} />
							</div>
						</div>
						<div>
							<p className='text-sm text-muted-foreground mb-1'>Дата заказа</p>
							<p className='font-medium'>{formatDate(order.createdAt)}</p>
						</div>
						<div>
							<p className='text-sm text-muted-foreground mb-1'>Способ оплаты</p>
							<p className='font-medium'>
								{order.paymentMethod
									? getPaymentTypeText(order.paymentMethod.type)
									: 'Не указан'}
							</p>
						</div>
					</div>

					{order.deliveryAddress && (
						<div>
							<h3 className='font-semibold mb-3 flex items-center gap-2'>
								<IconTruck className='w-5 h-5' />
								Адрес доставки
							</h3>
							<div className='bg-muted/30 rounded-lg p-4'>
								<p className='font-medium'>{order.deliveryAddress.name}</p>
								<p className='text-sm text-muted-foreground mt-1'>
									{order.deliveryAddress.street},
									<br />
									{order.deliveryAddress.city}, {order.deliveryAddress.postalCode}
								</p>
							</div>
						</div>
					)}

					<div>
						<h3 className='font-semibold mb-3'>Товары</h3>
						<div className='space-y-3'>
							{order.orderItems.map(item => (
								<div
									key={item.id}
									className='flex items-center gap-4 p-3 bg-muted/30 rounded-lg'
								>
									<div className='w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0'>
										{item.product.imageUrl ? (
											<Image
												src={item.product.imageUrl}
												alt={item.product.name}
												className='object-cover'
												width={100}
												height={100}
												sizes='64px'
											/>
										) : (
											<div className='w-full h-full flex items-center justify-center'>
												<IconPackage className='w-8 h-8 text-muted-foreground' />
											</div>
										)}
									</div>
									<div className='flex-1'>
										<Link
											href={`/catalog?search=${encodeURIComponent(item.product.name)}`}
											className='font-medium hover:text-primary transition-colors'
										>
											{item.product.name}
										</Link>
										<p className='text-sm text-muted-foreground'>
											{item.quantity} шт. × {formatPrice(item.priceAtPurchase)}
										</p>
									</div>
									<div className='text-right'>
										<p className='font-bold'>
											{formatPrice(item.priceAtPurchase * item.quantity)}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>

					<div className='border-t border-border pt-4'>
						<div className='flex justify-between items-center text-lg'>
							<span className='font-semibold'>Итого к оплате:</span>
							<span className='font-bold text-primary text-xl'>
								{formatPrice(order.totalPrice)}
							</span>
						</div>
					</div>

					{order.status === 'PENDING' && (
						<button
							onClick={() => onRequestCancel(order)}
							className='w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors'
						>
							<IconX className='w-5 h-5' />
							Отменить заказ
						</button>
					)}
				</div>
			</div>
		</div>
	);
};

export default OrderDetailsModal;
