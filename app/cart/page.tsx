'use client';

import { type FormEvent, useEffect, useState } from 'react';
import CartEmptyState from '@/components/Cart/CartEmptyState';
import CartItemCard from '@/components/Cart/CartItemCard';
import CartLoadingState from '@/components/Cart/CartLoadingState';
import CartSummary from '@/components/Cart/CartSummary';
import CheckoutModal from '@/components/Cart/CheckoutModal';
import Notice from '@/components/ui/Notice';
import { useAuth } from '@/providers/AuthProvider';
import {
	createCheckoutAddress,
	createCheckoutPaymentMethod,
	createOrder,
	getCart,
	getCheckoutAddresses,
	getCheckoutPaymentMethods,
	getCurrentUser,
	removeCartItem,
	updateCartItem,
} from '@/lib/api/cart';
import {
	Address,
	AddressFormData,
	CartItem,
	PaymentFormData,
	PaymentMethod,
	User,
} from '@/components/Cart/types';

const Cart = () => {
	const { isAuthenticated, isLoading: authLoading } = useAuth();
	const [cartItems, setCartItems] = useState<CartItem[]>([]);
	const [loading, setLoading] = useState(true);
	const [total, setTotal] = useState(0);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [currentStep, setCurrentStep] = useState(1);
	const [user, setUser] = useState<User | null>(null);
	const [addresses, setAddresses] = useState<Address[]>([]);
	const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
	const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
		null,
	);
	const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState<
		number | null
	>(null);
	const [phone, setPhone] = useState('');
	const [isProcessing, setIsProcessing] = useState(false);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);
	const [showAddressForm, setShowAddressForm] = useState(false);
	const [showPaymentForm, setShowPaymentForm] = useState(false);
	const [addressFormData, setAddressFormData] = useState<AddressFormData>({
		name: '',
		street: '',
		city: '',
		postalCode: '',
		country: 'Россия',
		isDefault: false,
	});
	const [paymentFormData, setPaymentFormData] = useState<PaymentFormData>({
		type: 'card',
		number: '',
		expiryMonth: '',
		expiryYear: '',
		email: '',
		bankName: '',
		accountNumber: '',
		isDefault: false,
	});

	useEffect(() => {
		const fetchCart = async () => {
			if (authLoading) {
				return;
			}

			setLoading(true);
			try {
				const data = await getCart();
				setCartItems(data.items);
				setTotal(data.total);
			} catch {
				setNotice({
					type: 'error',
					message: 'Не удалось загрузить корзину',
				});
			} finally {
				setLoading(false);
			}
		};

		void fetchCart();
	}, [authLoading, isAuthenticated]);

	const checkAuth = async () => {
		try {
			const userData = await getCurrentUser();
			if (userData) {
				setUser(userData);
				setPhone(userData.phone || '');
				return true;
			}
		} catch {
		}
		return false;
	};

	const loadUserData = async () => {
		try {
			const [addressesData, paymentData] = await Promise.all([
				getCheckoutAddresses(),
				getCheckoutPaymentMethods(),
			]);
			setAddresses(addressesData);
			const defaultAddress = addressesData.find((addr: Address) => addr.isDefault);
			if (defaultAddress) setSelectedAddressId(defaultAddress.id);

			setPaymentMethods(paymentData);
			const defaultPayment = paymentData.find((pm: PaymentMethod) => pm.isDefault);
			if (defaultPayment) setSelectedPaymentMethodId(defaultPayment.id);
		} catch {
			setNotice({
				type: 'error',
				message: 'Не удалось загрузить адреса и способы оплаты',
			});
		}
	};

	const handleCheckout = async () => {
		const isAuthenticated = await checkAuth();
		if (!isAuthenticated) {
			setCurrentStep(1);
		} else {
			await loadUserData();
			setCurrentStep(2);
		}
		setIsModalOpen(true);
	};

	const handleNextStep = () => {
		if (currentStep === 1 && !user) {
			setCurrentStep(2);
		} else if (currentStep === 2 && selectedAddressId) {
			setCurrentStep(3);
		} else if (currentStep === 3 && selectedPaymentMethodId) {
			setCurrentStep(4);
		} else if (currentStep === 4 && phone) {
			handlePlaceOrder();
		}
	};

	const handlePlaceOrder = async () => {
		if (!selectedAddressId || !selectedPaymentMethodId || !phone) {
			setNotice({
				type: 'error',
				message: 'Пожалуйста, заполните все обязательные поля',
			});
			return;
		}

		setIsProcessing(true);
		try {
			await createOrder({
				deliveryAddressId: selectedAddressId,
				paymentMethodId: selectedPaymentMethodId,
				phone,
			});
			setNotice({
				type: 'success',
				message: 'Заказ успешно оформлен',
			});
			setIsModalOpen(false);
			setCartItems([]);
			setTotal(0);
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при оформлении заказа',
			});
		} finally {
			setIsProcessing(false);
		}
	};

	const handleAddAddress = async (e: FormEvent) => {
		e.preventDefault();

		try {
			const newAddress = await createCheckoutAddress(addressFormData);
			setAddresses(current => {
				const nextAddresses = current
					.filter(address => !newAddress.isDefault || !address.isDefault)
					.concat(newAddress);
				return nextAddresses.sort(
					(first, second) => Number(second.isDefault) - Number(first.isDefault),
				);
			});
			setSelectedAddressId(newAddress.id);
			setShowAddressForm(false);
			resetAddressForm();
			setNotice({
				type: 'success',
				message: 'Адрес добавлен',
			});
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при добавлении адреса',
			});
		}
	};

	const handleAddPaymentMethod = async (e: FormEvent) => {
		e.preventDefault();

		try {
			const newMethod = await createCheckoutPaymentMethod(paymentFormData);
			setPaymentMethods(current => {
				const nextMethods = current
					.filter(method => !newMethod.isDefault || !method.isDefault)
					.concat(newMethod);
				return nextMethods.sort(
					(first, second) => Number(second.isDefault) - Number(first.isDefault),
				);
			});
			setSelectedPaymentMethodId(newMethod.id);
			setShowPaymentForm(false);
			resetPaymentForm();
			setNotice({
				type: 'success',
				message: 'Способ оплаты добавлен',
			});
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при добавлении способа оплаты',
			});
		}
	};

	const resetAddressForm = () => {
		setAddressFormData({
			name: '',
			street: '',
			city: '',
			postalCode: '',
			country: 'Россия',
			isDefault: false,
		});
	};

	const resetPaymentForm = () => {
		setPaymentFormData({
			type: 'card',
			number: '',
			expiryMonth: '',
			expiryYear: '',
			email: '',
			bankName: '',
			accountNumber: '',
			isDefault: false,
		});
	};

	const closeModal = () => {
		setIsModalOpen(false);
	};

	const goToPreviousStep = () => {
		setCurrentStep(currentStep - 1);
	};

	const handleRemove = async (productId: string) => {
		try {
			await removeCartItem(productId);
			const updatedItems = cartItems.filter(item => item.productId !== productId);
			setCartItems(updatedItems);
			setTotal(
				updatedItems.reduce(
					(sum, item) => sum + item.product.price * item.quantity,
					0,
				),
			);
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при удалении товара',
			});
		}
	};

	const handleUpdateQuantity = async (
		productId: string,
		newQuantity: number,
	) => {
		if (newQuantity <= 0) {
			handleRemove(productId);
			return;
		}

		try {
			await updateCartItem(productId, newQuantity);
			const updatedItems = cartItems.map(item =>
				item.productId === productId
					? { ...item, quantity: newQuantity }
					: item,
			);
			setCartItems(updatedItems);

			const newTotal = updatedItems.reduce(
				(sum, item) => sum + item.product.price * item.quantity,
				0,
			);
			setTotal(newTotal);
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Не удалось обновить количество товара',
			});
		}
	};

	if (loading) {
		return <CartLoadingState />;
	}

	if (cartItems.length === 0) {
		return <CartEmptyState />;
	}

	return (
		<div className='container mx-auto py-12 px-4'>
			{notice && (
				<div className='mb-6'>
					<Notice message={notice.message} variant={notice.type} />
				</div>
			)}
			<h1 className='text-3xl font-bold mb-8'>Корзина</h1>

			<div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
				<div className='lg:col-span-2 space-y-4'>
					{cartItems.map(item => (
						<CartItemCard
							key={item.productId}
							item={item}
							onDecrease={handleUpdateQuantity}
							onIncrease={handleUpdateQuantity}
							onRemove={handleRemove}
						/>
					))}
				</div>

				<CartSummary items={cartItems} total={total} onCheckout={handleCheckout} />
			</div>

			<CheckoutModal
				isOpen={isModalOpen}
				currentStep={currentStep}
				user={user}
				addresses={addresses}
				paymentMethods={paymentMethods}
				selectedAddressId={selectedAddressId}
				selectedPaymentMethodId={selectedPaymentMethodId}
				phone={phone}
				total={total}
				isProcessing={isProcessing}
				showAddressForm={showAddressForm}
				showPaymentForm={showPaymentForm}
				addressFormData={addressFormData}
				paymentFormData={paymentFormData}
				onClose={closeModal}
				onBack={goToPreviousStep}
				onNext={handleNextStep}
				onPlaceOrder={handlePlaceOrder}
				onPhoneChange={setPhone}
				onSelectAddress={setSelectedAddressId}
				onSelectPaymentMethod={setSelectedPaymentMethodId}
				onToggleAddressForm={setShowAddressForm}
				onTogglePaymentForm={setShowPaymentForm}
				onAddressFormChange={setAddressFormData}
				onPaymentFormChange={setPaymentFormData}
				onResetAddressForm={resetAddressForm}
				onResetPaymentForm={resetPaymentForm}
				onSubmitAddress={handleAddAddress}
				onSubmitPaymentMethod={handleAddPaymentMethod}
			/>
		</div>
	);
};

export default Cart;
