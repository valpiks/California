import { IconX } from '@tabler/icons-react';
import type { PaymentFormData } from '@/lib/types/profile';

interface PaymentMethodFormModalProps {
	open: boolean;
	editing: boolean;
	formData: PaymentFormData;
	onClose: () => void;
	onChange: (data: PaymentFormData) => void;
	onSubmit: (e: React.FormEvent) => void;
}

const PaymentMethodFormModal = ({
	open,
	editing,
	formData,
	onClose,
	onChange,
	onSubmit,
}: PaymentMethodFormModalProps) => {
	if (!open) {
		return null;
	}

	return (
		<div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm'>
			<div className='w-full max-w-md overflow-hidden rounded-lg border border-border bg-card shadow-xl'>
				<div className='flex items-center justify-between p-6 border-b border-border'>
					<h2 className='text-xl font-bold'>
						{editing
							? 'Редактировать способ оплаты'
							: 'Добавить способ оплаты'}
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
						<label className='block text-sm font-medium mb-2'>Тип оплаты</label>
						<select
							value={formData.type}
							onChange={e =>
								onChange({
									...formData,
									type: e.target.value as PaymentFormData['type'],
								})
							}
							className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
							required
						>
							<option value='card'>Банковская карта</option>
							<option value='paypal'>PayPal</option>
							<option value='bank'>Банковский перевод</option>
						</select>
					</div>

					{formData.type === 'card' && (
						<>
							<div>
								<label className='block text-sm font-medium mb-2'>Номер карты</label>
								<input
									type='text'
									value={formData.number}
									onChange={e => onChange({ ...formData, number: e.target.value })}
									placeholder='1234 5678 9012 3456'
									className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
									required={!editing}
									disabled={editing}
								/>
								{editing && (
									<p className='text-xs text-muted-foreground mt-1'>
										Номер карты нельзя изменить для безопасности
									</p>
								)}
							</div>

							<div className='grid grid-cols-3 gap-4'>
								<div>
									<label className='block text-sm font-medium mb-2'>Месяц</label>
									<input
										type='text'
										value={formData.expiryMonth}
										onChange={e =>
											onChange({ ...formData, expiryMonth: e.target.value })
										}
										placeholder='12'
										className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
										required={!editing}
										disabled={editing}
									/>
								</div>
								<div>
									<label className='block text-sm font-medium mb-2'>Год</label>
									<input
										type='text'
										value={formData.expiryYear}
										onChange={e =>
											onChange({ ...formData, expiryYear: e.target.value })
										}
										placeholder='2025'
										className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
										required={!editing}
										disabled={editing}
									/>
								</div>
							</div>
						</>
					)}

					{formData.type === 'paypal' && (
						<div>
							<label className='block text-sm font-medium mb-2'>Email PayPal</label>
							<input
								type='email'
								value={formData.email}
								onChange={e => onChange({ ...formData, email: e.target.value })}
								placeholder='your@email.com'
								className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
								required
							/>
						</div>
					)}

					{formData.type === 'bank' && (
						<>
							<div>
								<label className='block text-sm font-medium mb-2'>Название банка</label>
								<input
									type='text'
									value={formData.bankName}
									onChange={e => onChange({ ...formData, bankName: e.target.value })}
									placeholder='Сбербанк'
									className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
									required
								/>
							</div>
							<div>
								<label className='block text-sm font-medium mb-2'>Номер счета</label>
								<input
									type='text'
									value={formData.accountNumber}
									onChange={e =>
										onChange({ ...formData, accountNumber: e.target.value })
									}
									placeholder='12345678901234567890'
									className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
									required={!editing}
									disabled={editing}
								/>
								{editing && (
									<p className='text-xs text-muted-foreground mt-1'>
										Номер счета нельзя изменить для безопасности
									</p>
								)}
							</div>
						</>
					)}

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

export default PaymentMethodFormModal;
