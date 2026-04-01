import {
	IconCheck,
	IconCircleX,
	IconClock,
	IconPackage,
} from '@tabler/icons-react';
import { OrderStatus } from '@/lib/types/order';

interface OrderStatusBadgeProps {
	status: OrderStatus;
}

export const getOrderStatusText = (status: OrderStatus) => {
	switch (status) {
		case OrderStatus.PENDING:
			return 'В обработке';
		case OrderStatus.COMPLETED:
			return 'Выполнен';
		case OrderStatus.CANCELLED:
			return 'Отменён';
		default:
			return status;
	}
};

export const getOrderStatusColor = (status: OrderStatus) => {
	switch (status) {
		case OrderStatus.PENDING:
			return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
		case OrderStatus.COMPLETED:
			return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400';
		case OrderStatus.CANCELLED:
			return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400';
		default:
			return 'bg-gray-100 text-gray-800';
	}
};

export const getOrderStatusIcon = (status: OrderStatus) => {
	switch (status) {
		case OrderStatus.PENDING:
			return <IconClock className='w-5 h-5' />;
		case OrderStatus.COMPLETED:
			return <IconCheck className='w-5 h-5' />;
		case OrderStatus.CANCELLED:
			return <IconCircleX className='w-5 h-5' />;
		default:
			return <IconPackage className='w-5 h-5' />;
	}
};

const OrderStatusBadge = ({ status }: OrderStatusBadgeProps) => {
	return (
		<span
			className={`px-3 py-1 rounded-full text-sm font-medium ${getOrderStatusColor(
				status,
			)}`}
		>
			{getOrderStatusText(status)}
		</span>
	);
};

export default OrderStatusBadge;
