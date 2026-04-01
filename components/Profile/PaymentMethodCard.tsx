import { IconEdit, IconTrash } from '@tabler/icons-react';
import type { PaymentMethod } from '@/lib/types/profile';

interface PaymentMethodCardProps {
	method: PaymentMethod;
	onEdit: (method: PaymentMethod) => void;
	onDelete: (method: PaymentMethod) => void;
}

const PaymentMethodCard = ({
	method,
	onEdit,
	onDelete,
}: PaymentMethodCardProps) => {
	const normalizedType = method.type.toLowerCase();

	const display =
		normalizedType === 'card'
			? {
					icon: '💳',
					title: `${method.brand || 'Карта'} **** ${method.cardNumber ?? ''}`,
					subtitle: `Истекает ${method.expiryDate ?? ''}`,
				}
			: normalizedType === 'paypal'
				? {
						icon: '🅿️',
						title: 'PayPal',
						subtitle: method.email ?? '',
					}
				: {
						icon: '🏦',
						title: method.bankName || 'Банковский перевод',
						subtitle: `****${method.accountNumber?.slice(-4) ?? ''}`,
					};

	return (
		<div className='bg-card border border-border rounded-lg p-6 flex items-center justify-between'>
			<div className='flex items-center gap-4'>
				<div className='text-2xl'>{display.icon}</div>
				<div>
					<div className='flex items-center gap-2 mb-1'>
						<h3 className='font-semibold text-lg'>{display.title}</h3>
						{method.isDefault && (
							<span className='text-xs bg-primary/10 text-primary px-2 py-1 rounded'>
								По умолчанию
							</span>
						)}
					</div>
					<p className='text-muted-foreground'>{display.subtitle}</p>
				</div>
			</div>
			<div className='flex items-center gap-2'>
				<button
					onClick={() => onEdit(method)}
					className='p-2 hover:bg-muted rounded-lg transition-colors'
					title='Редактировать'
				>
					<IconEdit className='w-5 h-5' />
				</button>
				<button
					onClick={() => onDelete(method)}
					className='p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors'
					title='Удалить'
				>
					<IconTrash className='w-5 h-5' />
				</button>
			</div>
		</div>
	);
};

export default PaymentMethodCard;
