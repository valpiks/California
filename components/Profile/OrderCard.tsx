import {
	IconChevronDown,
	IconChevronUp,
	IconEye,
	IconPackage,
	IconX,
} from '@tabler/icons-react';
import Image from 'next/image';
import type { Order } from '@/lib/types/order';
import OrderStatusBadge, {
	getOrderStatusIcon,
} from './OrderStatusBadge';

interface OrderCardProps {
	order: Order;
	expanded: boolean;
	formatDate: (dateString: string) => string;
	formatPrice: (price: number) => string;
	onToggleExpand: (orderId: string) => void;
	onOpenDetails: (order: Order) => void;
	onRequestCancel: (order: Order) => void;
}

const OrderCard = ({
	order,
	expanded,
	formatDate,
	formatPrice,
	onToggleExpand,
	onOpenDetails,
	onRequestCancel,
}: OrderCardProps) => {
	return (
		<div className='bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow'>
			<div className='p-6 border-b border-border'>
				<div className='flex items-center justify-between mb-4'>
					<div className='flex items-center gap-3'>
						{getOrderStatusIcon(order.status)}
						<OrderStatusBadge status={order.status} />
					</div>
					<button
						onClick={() => onToggleExpand(order.id)}
						className='p-2 hover:bg-muted rounded-lg transition-colors'
					>
						{expanded ? (
							<IconChevronUp className='w-5 h-5' />
						) : (
							<IconChevronDown className='w-5 h-5' />
						)}
					</button>
				</div>

				<div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-sm'>
					<div>
						<p className='text-muted-foreground mb-1'>Номер заказа</p>
						<p className='font-medium'>#{order.id.slice(-8)}</p>
					</div>
					<div>
						<p className='text-muted-foreground mb-1'>Дата заказа</p>
						<p className='font-medium'>{formatDate(order.createdAt)}</p>
					</div>
					<div>
						<p className='text-muted-foreground mb-1'>Сумма заказа</p>
						<p className='font-bold text-primary'>{formatPrice(order.totalPrice)}</p>
					</div>
					<div>
						<p className='text-muted-foreground mb-1'>Товаров</p>
						<p className='font-medium'>
							{order.orderItems.reduce((sum, item) => sum + item.quantity, 0)} шт.
						</p>
					</div>
				</div>

				<div className='mt-4 flex gap-3'>
					<button
						onClick={() => onOpenDetails(order)}
						className='flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors'
					>
						<IconEye className='w-4 h-4' />
						Детали заказа
					</button>
					{order.status === 'PENDING' && (
						<button
							onClick={() => onRequestCancel(order)}
							className='flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors'
						>
							<IconX className='w-4 h-4' />
							Отменить заказ
						</button>
					)}
				</div>
			</div>

			{expanded && (
				<div className='p-6 bg-muted/30'>
					<h3 className='font-semibold mb-4'>Товары в заказе</h3>
					<div className='space-y-3'>
						{order.orderItems.map(item => (
							<div
								key={item.id}
								className='flex items-center gap-4 p-3 bg-card rounded-lg border border-border'
							>
								<div className='w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0'>
									{item.product.imageUrl ? (
										<Image
											src={item.product.imageUrl}
											alt={item.product.name}
											width={100}
											height={100}
											className='object-cover'
											sizes='64px'
										/>
									) : (
										<div className='w-full h-full flex items-center justify-center'>
											<IconPackage className='w-8 h-8 text-muted-foreground' />
										</div>
									)}
								</div>
								<div className='flex-1'>
									<h4 className='font-medium'>{item.product.name}</h4>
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
			)}
		</div>
	);
};

export default OrderCard;
