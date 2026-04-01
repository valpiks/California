'use client';

import PaymentMethodCard from '@/components/Profile/PaymentMethodCard';
import PaymentMethodFormModal from '@/components/Profile/PaymentMethodFormModal';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import EmptyState from '@/components/ui/EmptyState';
import Notice from '@/components/ui/Notice';
import PageLoadingState from '@/components/ui/PageLoadingState';
import {
	createPaymentMethod,
	deletePaymentMethod,
	getPaymentMethods,
	updatePaymentMethod,
} from '@/lib/api/profile';
import type { PaymentFormData, PaymentMethod } from '@/lib/types/profile';
import { IconCreditCard, IconPlus } from '@tabler/icons-react';
import Link from 'next/link';
import { type FormEvent, useEffect, useState } from 'react';

const initialFormData: PaymentFormData = {
	type: 'card',
	number: '',
	expiryMonth: '',
	expiryYear: '',
	email: '',
	bankName: '',
	accountNumber: '',
	isDefault: false,
};

const PaymentMethodsPage = () => {
	const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
	const [loading, setLoading] = useState(true);
	const [showAddModal, setShowAddModal] = useState(false);
	const [editingMethod, setEditingMethod] = useState<PaymentMethod | null>(null);
	const [methodToDelete, setMethodToDelete] = useState<PaymentMethod | null>(null);
	const [formData, setFormData] = useState<PaymentFormData>(initialFormData);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);

	useEffect(() => {
		void loadPaymentMethods();
	}, []);

	const loadPaymentMethods = async () => {
		try {
			setPaymentMethods(await getPaymentMethods());
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Ошибка при загрузке способов оплаты',
			});
		} finally {
			setLoading(false);
		}
	};

	const resetForm = () => {
		setFormData(initialFormData);
	};

	const closeModal = () => {
		setShowAddModal(false);
		setEditingMethod(null);
		resetForm();
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();

		try {
			let savedMethod: PaymentMethod;

			if (editingMethod) {
				savedMethod = await updatePaymentMethod(editingMethod.id, formData);
				setPaymentMethods(current =>
					current.map(method =>
						method.id === editingMethod.id ? savedMethod : method,
					),
				);
				setNotice({ type: 'success', message: 'Способ оплаты обновлен' });
			} else {
				savedMethod = await createPaymentMethod(formData);
				setPaymentMethods(current => {
					const nextMethods = current
						.filter(method => !savedMethod.isDefault || !method.isDefault)
						.concat(savedMethod);
					return nextMethods.sort(
						(first, second) => Number(second.isDefault) - Number(first.isDefault),
					);
				});
				setNotice({ type: 'success', message: 'Способ оплаты добавлен' });
			}

			closeModal();
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при сохранении способа оплаты',
			});
		}
	};

	const handleEdit = (method: PaymentMethod) => {
		setEditingMethod(method);
		setFormData({
			type: method.type.toLowerCase() as PaymentFormData['type'],
			number: method.cardNumber ? `**** **** **** ${method.cardNumber}` : '',
			expiryMonth: method.expiryDate?.split('/')[0] ?? '',
			expiryYear: method.expiryDate?.split('/')[1] ?? '',
			email: method.email ?? '',
			bankName: method.bankName ?? '',
			accountNumber: method.accountNumber ?? '',
			isDefault: method.isDefault,
		});
		setShowAddModal(true);
	};

	const openAddModal = () => {
		setEditingMethod(null);
		resetForm();
		setShowAddModal(true);
	};

	const handleConfirmDelete = async () => {
		if (!methodToDelete) {
			return;
		}

		try {
			await deletePaymentMethod(methodToDelete.id);
			setPaymentMethods(current =>
				current.filter(method => method.id !== methodToDelete.id),
			);
			setMethodToDelete(null);
			setNotice({ type: 'success', message: 'Способ оплаты удален' });
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при удалении способа оплаты',
			});
		}
	};

	if (loading) {
		return <PageLoadingState message='Загрузка способов оплаты...' />;
	}

	return (
		<div className='container mx-auto py-8 px-4 max-w-4xl'>
			<div className='flex items-center justify-between mb-8'>
				<div>
					<h1 className='text-3xl font-bold mb-2'>Способы оплаты</h1>
					<p className='text-muted-foreground'>
						Управляйте своими способами оплаты
					</p>
				</div>
				<button
					onClick={openAddModal}
					className='flex items-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors'
				>
					<IconPlus className='w-5 h-5' />
					Добавить способ оплаты
				</button>
			</div>

			{notice && (
				<div className='mb-6'>
					<Notice message={notice.message} variant={notice.type} />
				</div>
			)}

			{paymentMethods.length === 0 ? (
				<EmptyState
					icon={<IconCreditCard className='h-10 w-10' />}
					title='Нет сохраненных способов оплаты'
					description='Добавьте способ оплаты для быстрого оформления заказов.'
					action={
						<button
							onClick={openAddModal}
							className='rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary/90'
						>
							Добавить способ оплаты
						</button>
					}
				/>
			) : (
				<div className='grid gap-4'>
					{paymentMethods.map(method => (
						<PaymentMethodCard
							key={method.id}
							method={method}
							onEdit={handleEdit}
							onDelete={setMethodToDelete}
						/>
					))}
				</div>
			)}

			<PaymentMethodFormModal
				open={showAddModal}
				editing={Boolean(editingMethod)}
				formData={formData}
				onClose={closeModal}
				onChange={setFormData}
				onSubmit={handleSubmit}
			/>

			<ConfirmDialog
				open={Boolean(methodToDelete)}
				title='Удалить способ оплаты?'
				description='Это действие нельзя отменить.'
				confirmLabel='Удалить'
				variant='danger'
				onConfirm={handleConfirmDelete}
				onCancel={() => setMethodToDelete(null)}
			/>

			<div className='mt-8 text-center'>
				<Link href='/profile' className='text-primary font-medium hover:underline'>
					← Вернуться в профиль
				</Link>
			</div>
		</div>
	);
};

export default PaymentMethodsPage;
