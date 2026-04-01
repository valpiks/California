import type { FormEvent } from 'react';
import {
	IconCreditCard,
	IconMapPin,
	IconPhone,
	IconShoppingBag,
	IconX,
} from '@tabler/icons-react';
import Link from 'next/link';
import {
	Address,
	AddressFormData,
	PaymentFormData,
	PaymentMethod,
	User,
} from './types';
import { formatPrice } from '@/lib/utils/format';

interface CheckoutModalProps {
	isOpen: boolean;
	currentStep: number;
	user: User | null;
	addresses: Address[];
	paymentMethods: PaymentMethod[];
	selectedAddressId: number | null;
	selectedPaymentMethodId: number | null;
	phone: string;
	total: number;
	isProcessing: boolean;
	showAddressForm: boolean;
	showPaymentForm: boolean;
	addressFormData: AddressFormData;
	paymentFormData: PaymentFormData;
	onClose: () => void;
	onBack: () => void;
	onNext: () => void;
	onPlaceOrder: () => void;
	onPhoneChange: (value: string) => void;
	onSelectAddress: (value: number) => void;
	onSelectPaymentMethod: (value: number) => void;
	onToggleAddressForm: (value: boolean) => void;
	onTogglePaymentForm: (value: boolean) => void;
	onAddressFormChange: (value: AddressFormData) => void;
	onPaymentFormChange: (value: PaymentFormData) => void;
	onResetAddressForm: () => void;
	onResetPaymentForm: () => void;
	onSubmitAddress: (e: FormEvent) => void;
	onSubmitPaymentMethod: (e: FormEvent) => void;
}

const CheckoutModal = ({
	isOpen,
	currentStep,
	user,
	addresses,
	paymentMethods,
	selectedAddressId,
	selectedPaymentMethodId,
	phone,
	total,
	isProcessing,
	showAddressForm,
	showPaymentForm,
	addressFormData,
	paymentFormData,
	onClose,
	onBack,
	onNext,
	onPlaceOrder,
	onPhoneChange,
	onSelectAddress,
	onSelectPaymentMethod,
	onToggleAddressForm,
	onTogglePaymentForm,
	onAddressFormChange,
	onPaymentFormChange,
	onResetAddressForm,
	onResetPaymentForm,
	onSubmitAddress,
	onSubmitPaymentMethod,
}: CheckoutModalProps) => {
	if (!isOpen) {
		return null;
	}

	return (
		<div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm'>
			<div className='max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-card shadow-xl'>
				<div className='flex items-center justify-between p-6 border-b border-border'>
					<h2 className='text-xl font-bold'>Оформление заказа</h2>
					<button
						onClick={onClose}
						className='p-2 hover:bg-muted rounded-lg transition-colors'
					>
						<IconX className='w-5 h-5' />
					</button>
				</div>

				<div className='p-6'>
					{currentStep === 1 && !user && (
						<div className='space-y-4'>
							<div className='text-center'>
								<IconShoppingBag className='w-12 h-12 mx-auto text-muted-foreground mb-4' />
								<h3 className='text-lg font-semibold mb-2'>Войдите в аккаунт</h3>
								<p className='text-muted-foreground'>
									Для оформления заказа необходимо войти в систему или
									зарегистрироваться
								</p>
							</div>
							<div className='flex gap-3'>
								<Link
									href='/login?next=/cart'
									className='flex-1 bg-primary text-white font-bold py-2 px-4 rounded-lg text-center hover:bg-primary/90 transition-colors'
								>
									Войти
								</Link>
								<Link
									href='/register?next=/cart'
									className='flex-1 border border-primary text-primary font-bold py-2 px-4 rounded-lg text-center hover:bg-primary/5 transition-colors'
								>
									Регистрация
								</Link>
							</div>
						</div>
					)}

					{currentStep === 2 && (
						<div className='space-y-4'>
							<div className='flex items-center gap-2 mb-4'>
								<IconMapPin className='w-5 h-5 text-primary' />
								<h3 className='text-lg font-semibold'>Адрес доставки</h3>
							</div>

							{addresses.length === 0 && !showAddressForm ? (
								<div className='text-center py-8'>
									<p className='text-muted-foreground mb-4'>
										У вас нет сохраненных адресов
									</p>
									<button
										onClick={() => onToggleAddressForm(true)}
										className='inline-flex items-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors'
									>
										Добавить адрес
									</button>
								</div>
							) : (
								<div className='space-y-3'>
									{addresses.map(address => (
										<label
											key={address.id}
											className='flex items-start gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors'
										>
											<input
												type='radio'
												name='address'
												value={address.id}
												checked={selectedAddressId === address.id}
												onChange={e =>
													onSelectAddress(Number.parseInt(e.target.value, 10))
												}
												className='mt-1'
											/>
											<div className='flex-1'>
												<div className='flex items-center gap-2'>
													<span className='font-medium'>{address.name}</span>
													{address.isDefault && (
														<span className='text-xs bg-primary/10 text-primary px-2 py-1 rounded'>
															По умолчанию
														</span>
													)}
												</div>
												<p className='text-sm text-muted-foreground mt-1'>
													{address.street}, {address.city}, {address.postalCode},{' '}
													{address.country}
												</p>
											</div>
										</label>
									))}

									{!showAddressForm && (
										<button
											onClick={() => onToggleAddressForm(true)}
											className='inline-flex items-center gap-2 text-primary font-medium hover:underline'
										>
											+ Добавить новый адрес
										</button>
									)}
								</div>
							)}

							{showAddressForm && (
								<div className='border border-border rounded-lg p-4 bg-muted/20'>
									<div className='flex items-center justify-between mb-4'>
										<h4 className='font-semibold'>Добавить новый адрес</h4>
										<button
											onClick={() => {
												onToggleAddressForm(false);
												onResetAddressForm();
											}}
											className='text-muted-foreground hover:text-foreground'
										>
											<IconX className='w-5 h-5' />
										</button>
									</div>

									<form onSubmit={onSubmitAddress} className='space-y-3'>
										<div>
											<label className='block text-sm font-medium mb-1'>
												Название адреса
											</label>
											<input
												type='text'
												value={addressFormData.name}
												onChange={e =>
													onAddressFormChange({
														...addressFormData,
														name: e.target.value,
													})
												}
												placeholder='Дом, Работа и т.д.'
												className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
												required
											/>
										</div>

										<div>
											<label className='block text-sm font-medium mb-1'>
												Улица и дом
											</label>
											<input
												type='text'
												value={addressFormData.street}
												onChange={e =>
													onAddressFormChange({
														...addressFormData,
														street: e.target.value,
													})
												}
												placeholder='ул. Ленина, д. 1, кв. 1'
												className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
												required
											/>
										</div>

										<div className='grid grid-cols-2 gap-3'>
											<div>
												<label className='block text-sm font-medium mb-1'>
													Город
												</label>
												<input
													type='text'
													value={addressFormData.city}
													onChange={e =>
														onAddressFormChange({
															...addressFormData,
															city: e.target.value,
														})
													}
													placeholder='Москва'
													className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
													required
												/>
											</div>
											<div>
												<label className='block text-sm font-medium mb-1'>
													Индекс
												</label>
												<input
													type='text'
													value={addressFormData.postalCode}
													onChange={e =>
														onAddressFormChange({
															...addressFormData,
															postalCode: e.target.value,
														})
													}
													placeholder='101000'
													className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
													required
												/>
											</div>
										</div>

										<div>
											<label className='block text-sm font-medium mb-1'>
												Страна
											</label>
											<input
												type='text'
												value={addressFormData.country}
												onChange={e =>
													onAddressFormChange({
														...addressFormData,
														country: e.target.value,
													})
												}
												placeholder='Россия'
												className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
												required
											/>
										</div>

										<div className='flex items-center gap-2'>
											<input
												type='checkbox'
												id='addressDefault'
												checked={addressFormData.isDefault}
												onChange={e =>
													onAddressFormChange({
														...addressFormData,
														isDefault: e.target.checked,
													})
												}
												className='rounded'
											/>
											<label htmlFor='addressDefault' className='text-sm'>
												Установить по умолчанию
											</label>
										</div>

										<div className='flex gap-2 pt-2'>
											<button
												type='submit'
												className='flex-1 bg-primary text-white font-bold py-2 px-3 rounded hover:bg-primary/90 transition-colors text-sm'
											>
												Добавить адрес
											</button>
											<button
												type='button'
												onClick={() => {
													onToggleAddressForm(false);
													onResetAddressForm();
												}}
												className='px-3 py-2 border border-border rounded hover:bg-muted transition-colors text-sm'
											>
												Отмена
											</button>
										</div>
									</form>
								</div>
							)}
						</div>
					)}

					{currentStep === 3 && (
						<div className='space-y-4'>
							<div className='flex items-center gap-2 mb-4'>
								<IconCreditCard className='w-5 h-5 text-primary' />
								<h3 className='text-lg font-semibold'>Способ оплаты</h3>
							</div>

							{paymentMethods.length === 0 && !showPaymentForm ? (
								<div className='text-center py-8'>
									<p className='text-muted-foreground mb-4'>
										У вас нет сохраненных способов оплаты
									</p>
									<button
										onClick={() => onTogglePaymentForm(true)}
										className='inline-flex items-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors'
									>
										Добавить способ оплаты
									</button>
								</div>
							) : (
								<div className='space-y-3'>
									{paymentMethods.map(method => (
										<label
											key={method.id}
											className='flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors'
										>
											<input
												type='radio'
												name='payment'
												value={method.id}
												checked={selectedPaymentMethodId === method.id}
												onChange={e =>
													onSelectPaymentMethod(
														Number.parseInt(e.target.value, 10),
													)
												}
											/>
											<div className='flex-1'>
												<div className='flex items-center gap-2'>
													<span className='font-medium'>
														{method.type === 'CARD'
															? 'Карта'
															: method.type === 'PAYPAL'
																? 'PayPal'
																: 'Банковский перевод'}
													</span>
													{method.isDefault && (
														<span className='text-xs bg-primary/10 text-primary px-2 py-1 rounded'>
															По умолчанию
														</span>
													)}
												</div>
												{method.type === 'CARD' && method.cardNumber && (
													<p className='text-sm text-muted-foreground'>
														**** **** **** {method.cardNumber}
													</p>
												)}
												{method.type === 'PAYPAL' && method.email && (
													<p className='text-sm text-muted-foreground'>
														{method.email}
													</p>
												)}
												{method.type === 'BANK' && method.accountNumber && (
													<p className='text-sm text-muted-foreground'>
														****{method.accountNumber.slice(-4)}
													</p>
												)}
											</div>
										</label>
									))}

									{!showPaymentForm && (
										<button
											onClick={() => onTogglePaymentForm(true)}
											className='inline-flex items-center gap-2 text-primary font-medium hover:underline'
										>
											+ Добавить новый способ оплаты
										</button>
									)}
								</div>
							)}

							{showPaymentForm && (
								<div className='border border-border rounded-lg p-4 bg-muted/20'>
									<div className='flex items-center justify-between mb-4'>
										<h4 className='font-semibold'>Добавить способ оплаты</h4>
										<button
											onClick={() => {
												onTogglePaymentForm(false);
												onResetPaymentForm();
											}}
											className='text-muted-foreground hover:text-foreground'
										>
											<IconX className='w-5 h-5' />
										</button>
									</div>

									<form onSubmit={onSubmitPaymentMethod} className='space-y-3'>
										<div>
											<label className='block text-sm font-medium mb-1'>
												Тип оплаты
											</label>
											<select
												value={paymentFormData.type}
												onChange={e =>
													onPaymentFormChange({
														...paymentFormData,
														type: e.target.value as PaymentFormData['type'],
													})
												}
												className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
												required
											>
												<option value='card'>Банковская карта</option>
												<option value='paypal'>PayPal</option>
												<option value='bank'>Банковский перевод</option>
											</select>
										</div>

										{paymentFormData.type === 'card' && (
											<>
												<div>
													<label className='block text-sm font-medium mb-1'>
														Номер карты
													</label>
													<input
														type='text'
														value={paymentFormData.number}
														onChange={e =>
															onPaymentFormChange({
																...paymentFormData,
																number: e.target.value,
															})
														}
														placeholder='1234 5678 9012 3456'
														className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
														required
													/>
												</div>

												<div className='grid grid-cols-2 gap-2'>
													<div>
														<label className='block text-sm font-medium mb-1'>
															Месяц
														</label>
														<input
															type='text'
															value={paymentFormData.expiryMonth}
															onChange={e =>
																onPaymentFormChange({
																	...paymentFormData,
																	expiryMonth: e.target.value,
																})
															}
															placeholder='12'
															className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
															required
														/>
													</div>
													<div>
														<label className='block text-sm font-medium mb-1'>
															Год
														</label>
														<input
															type='text'
															value={paymentFormData.expiryYear}
															onChange={e =>
																onPaymentFormChange({
																	...paymentFormData,
																	expiryYear: e.target.value,
																})
															}
															placeholder='2025'
															className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
															required
														/>
													</div>
												</div>
											</>
										)}

										{paymentFormData.type === 'paypal' && (
											<div>
												<label className='block text-sm font-medium mb-1'>
													Email PayPal
												</label>
												<input
													type='email'
													value={paymentFormData.email}
													onChange={e =>
														onPaymentFormChange({
															...paymentFormData,
															email: e.target.value,
														})
													}
													placeholder='your@email.com'
													className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
													required
												/>
											</div>
										)}

										{paymentFormData.type === 'bank' && (
											<>
												<div>
													<label className='block text-sm font-medium mb-1'>
														Название банка
													</label>
													<input
														type='text'
														value={paymentFormData.bankName}
														onChange={e =>
															onPaymentFormChange({
																...paymentFormData,
																bankName: e.target.value,
															})
														}
														placeholder='Сбербанк'
														className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
														required
													/>
												</div>
												<div>
													<label className='block text-sm font-medium mb-1'>
														Номер счета
													</label>
													<input
														type='text'
														value={paymentFormData.accountNumber}
														onChange={e =>
															onPaymentFormChange({
																...paymentFormData,
																accountNumber: e.target.value,
															})
														}
														placeholder='12345678901234567890'
														className='w-full p-2 border border-border rounded focus:outline-none focus:ring-2 focus:ring-primary text-sm'
														required
													/>
												</div>
											</>
										)}

										<div className='flex items-center gap-2'>
											<input
												type='checkbox'
												id='paymentDefault'
												checked={paymentFormData.isDefault}
												onChange={e =>
													onPaymentFormChange({
														...paymentFormData,
														isDefault: e.target.checked,
													})
												}
												className='rounded'
											/>
											<label htmlFor='paymentDefault' className='text-sm'>
												Установить по умолчанию
											</label>
										</div>

										<div className='flex gap-2 pt-2'>
											<button
												type='submit'
												className='flex-1 bg-primary text-white font-bold py-2 px-3 rounded hover:bg-primary/90 transition-colors text-sm'
											>
												Добавить способ оплаты
											</button>
											<button
												type='button'
												onClick={() => {
													onTogglePaymentForm(false);
													onResetPaymentForm();
												}}
												className='px-3 py-2 border border-border rounded hover:bg-muted transition-colors text-sm'
											>
												Отмена
											</button>
										</div>
									</form>
								</div>
							)}
						</div>
					)}

					{currentStep === 4 && (
						<div className='space-y-4'>
							<div className='flex items-center gap-2 mb-4'>
								<IconPhone className='w-5 h-5 text-primary' />
								<h3 className='text-lg font-semibold'>Контактная информация</h3>
							</div>

							<div>
								<label className='block text-sm font-medium mb-2'>
									Номер телефона
								</label>
								<input
									type='tel'
									value={phone}
									onChange={e => onPhoneChange(e.target.value)}
									placeholder='+7 (999) 123-45-67'
									className='w-full p-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
									required
								/>
							</div>

							<div className='bg-muted/50 p-4 rounded-lg'>
								<div className='flex justify-between items-center'>
									<span className='font-medium'>Итого к оплате:</span>
									<span className='text-lg font-bold text-primary'>
										{formatPrice(total)}
									</span>
								</div>
							</div>
						</div>
					)}
				</div>

				{currentStep > 1 && (
					<div className='flex items-center justify-between p-6 border-t border-border'>
						<button
							onClick={onBack}
							className='px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors'
						>
							Назад
						</button>

						{currentStep < 4 ? (
							<button
								onClick={onNext}
								disabled={
									(currentStep === 2 && !selectedAddressId) ||
									(currentStep === 3 && !selectedPaymentMethodId)
								}
								className='px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
							>
								Далее
							</button>
						) : (
							<button
								onClick={onPlaceOrder}
								disabled={isProcessing || !phone}
								className='px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
							>
								{isProcessing ? 'Оформление...' : 'Оформить заказ'}
							</button>
						)}
					</div>
				)}
			</div>
		</div>
	);
};

export default CheckoutModal;
