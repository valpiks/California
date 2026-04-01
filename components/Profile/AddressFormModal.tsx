import { IconX } from '@tabler/icons-react';
import type { AddressFormData } from '@/lib/types/profile';

interface AddressFormModalProps {
	open: boolean;
	editing: boolean;
	formData: AddressFormData;
	onClose: () => void;
	onChange: (data: AddressFormData) => void;
	onSubmit: (e: React.FormEvent) => void;
}

const AddressFormModal = ({
	open,
	editing,
	formData,
	onClose,
	onChange,
	onSubmit,
}: AddressFormModalProps) => {
	if (!open) {
		return null;
	}

	return (
		<div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm'>
			<div className='w-full max-w-md overflow-hidden rounded-lg border border-border bg-card shadow-xl'>
				<div className='flex items-center justify-between p-6 border-b border-border'>
					<h2 className='text-xl font-bold'>
						{editing ? 'Редактировать адрес' : 'Добавить адрес'}
					</h2>
					<button
						onClick={onClose}
						className='p-2 hover:bg-muted rounded-lg transition-colors'
					>
						<IconX className='w-5 h-5' />
					</button>
				</div>

				<form onSubmit={onSubmit} className='p-6 space-y-4'>
					<div>
						<label className='block text-sm font-medium mb-2'>Название адреса</label>
						<input
							type='text'
							value={formData.name}
							onChange={e => onChange({ ...formData, name: e.target.value })}
							placeholder='Дом, Работа и т.д.'
							className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
							required
						/>
					</div>

					<div>
						<label className='block text-sm font-medium mb-2'>Улица и дом</label>
						<input
							type='text'
							value={formData.street}
							onChange={e => onChange({ ...formData, street: e.target.value })}
							placeholder='ул. Ленина, д. 1, кв. 1'
							className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
							required
						/>
					</div>

					<div className='grid grid-cols-2 gap-4'>
						<div>
							<label className='block text-sm font-medium mb-2'>Город</label>
							<input
								type='text'
								value={formData.city}
								onChange={e => onChange({ ...formData, city: e.target.value })}
								placeholder='Москва'
								className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
								required
							/>
						</div>
						<div>
							<label className='block text-sm font-medium mb-2'>Индекс</label>
							<input
								type='text'
								value={formData.postalCode}
								onChange={e =>
									onChange({ ...formData, postalCode: e.target.value })
								}
								placeholder='101000'
								className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
								required
							/>
						</div>
					</div>

					<div>
						<label className='block text-sm font-medium mb-2'>Страна</label>
						<input
							type='text'
							value={formData.country}
							onChange={e => onChange({ ...formData, country: e.target.value })}
							placeholder='Россия'
							className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
							required
						/>
					</div>

					<div className='flex items-center gap-2'>
						<input
							type='checkbox'
							id='isDefault'
							checked={formData.isDefault}
							onChange={e => onChange({ ...formData, isDefault: e.target.checked })}
							className='rounded'
						/>
						<label htmlFor='isDefault' className='text-sm font-medium'>
							Установить по умолчанию
						</label>
					</div>

					<div className='flex gap-3 pt-4'>
						<button
							type='submit'
							className='flex-1 bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors'
						>
							{editing ? 'Сохранить' : 'Добавить'}
						</button>
						<button
							type='button'
							onClick={onClose}
							className='px-4 py-3 border border-border rounded-lg hover:bg-muted transition-colors'
						>
							Отмена
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AddressFormModal;
