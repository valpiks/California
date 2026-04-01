import { IconEdit, IconTrash } from '@tabler/icons-react';
import type { Address } from '@/lib/types/profile';

interface AddressCardProps {
	address: Address;
	onEdit: (address: Address) => void;
	onDelete: (address: Address) => void;
}

const AddressCard = ({ address, onEdit, onDelete }: AddressCardProps) => {
	return (
		<div className='bg-card border border-border rounded-lg p-6 flex items-center justify-between'>
			<div className='flex-1'>
				<div className='flex items-center gap-2 mb-2'>
					<h3 className='font-semibold text-lg'>{address.name}</h3>
					{address.isDefault && (
						<span className='text-xs bg-primary/10 text-primary px-2 py-1 rounded'>
							По умолчанию
						</span>
					)}
				</div>
				<p className='text-muted-foreground'>
					{address.street}, {address.city}, {address.postalCode}, {address.country}
				</p>
			</div>
			<div className='flex items-center gap-2'>
				<button
					onClick={() => onEdit(address)}
					className='p-2 hover:bg-muted rounded-lg transition-colors'
					title='Редактировать'
				>
					<IconEdit className='w-5 h-5' />
				</button>
				<button
					onClick={() => onDelete(address)}
					className='p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors'
					title='Удалить'
				>
					<IconTrash className='w-5 h-5' />
				</button>
			</div>
		</div>
	);
};

export default AddressCard;
