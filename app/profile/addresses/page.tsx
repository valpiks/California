'use client';

import AddressCard from '@/components/Profile/AddressCard';
import AddressFormModal from '@/components/Profile/AddressFormModal';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import EmptyState from '@/components/ui/EmptyState';
import Notice from '@/components/ui/Notice';
import PageLoadingState from '@/components/ui/PageLoadingState';
import {
	createAddress,
	deleteAddress,
	getAddresses,
	updateAddress,
} from '@/lib/api/profile';
import type { Address, AddressFormData } from '@/lib/types/profile';
import { IconMapPin, IconPlus } from '@tabler/icons-react';
import Link from 'next/link';
import { type FormEvent, useEffect, useState } from 'react';

const initialFormData: AddressFormData = {
	name: '',
	street: '',
	city: '',
	postalCode: '',
	country: 'Россия',
	isDefault: false,
};

const AddressesPage = () => {
	const [addresses, setAddresses] = useState<Address[]>([]);
	const [loading, setLoading] = useState(true);
	const [showAddModal, setShowAddModal] = useState(false);
	const [editingAddress, setEditingAddress] = useState<Address | null>(null);
	const [addressToDelete, setAddressToDelete] = useState<Address | null>(null);
	const [formData, setFormData] = useState<AddressFormData>(initialFormData);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);

	useEffect(() => {
		void loadAddresses();
	}, []);

	const loadAddresses = async () => {
		try {
			setAddresses(await getAddresses());
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error ? error.message : 'Ошибка при загрузке адресов',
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
		setEditingAddress(null);
		resetForm();
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();

		try {
			if (editingAddress) {
				await updateAddress(editingAddress.id, formData);
				setNotice({ type: 'success', message: 'Адрес обновлен' });
			} else {
				await createAddress(formData);
				setNotice({ type: 'success', message: 'Адрес добавлен' });
			}

			await loadAddresses();
			closeModal();
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при сохранении адреса',
			});
		}
	};

	const handleEdit = (address: Address) => {
		setEditingAddress(address);
		setFormData({
			name: address.name,
			street: address.street,
			city: address.city,
			postalCode: address.postalCode,
			country: address.country,
			isDefault: address.isDefault,
		});
		setShowAddModal(true);
	};

	const openAddModal = () => {
		setEditingAddress(null);
		resetForm();
		setShowAddModal(true);
	};

	const handleConfirmDelete = async () => {
		if (!addressToDelete) {
			return;
		}

		try {
			await deleteAddress(addressToDelete.id);
			setNotice({ type: 'success', message: 'Адрес удален' });
			setAddressToDelete(null);
			await loadAddresses();
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при удалении адреса',
			});
		}
	};

	if (loading) {
		return <PageLoadingState message='Загрузка адресов...' />;
	}

	return (
		<div className='container mx-auto py-8 px-4 max-w-4xl'>
			<div className='flex items-center justify-between mb-8'>
				<div>
					<h1 className='text-3xl font-bold mb-2'>Адреса доставки</h1>
					<p className='text-muted-foreground'>
						Управляйте своими адресами для доставки
					</p>
				</div>
				<button
					onClick={openAddModal}
					className='flex items-center gap-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors'
				>
					<IconPlus className='w-5 h-5' />
					Добавить адрес
				</button>
			</div>

			{notice && (
				<div className='mb-6'>
					<Notice message={notice.message} variant={notice.type} />
				</div>
			)}

			{addresses.length === 0 ? (
				<EmptyState
					icon={<IconMapPin className='h-10 w-10' />}
					title='Нет сохраненных адресов'
					description='Добавьте адрес для быстрого оформления заказов.'
					action={
						<button
							onClick={openAddModal}
							className='rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary/90'
						>
							Добавить первый адрес
						</button>
					}
				/>
			) : (
				<div className='grid gap-4'>
					{addresses.map(address => (
						<AddressCard
							key={address.id}
							address={address}
							onEdit={handleEdit}
							onDelete={setAddressToDelete}
						/>
					))}
				</div>
			)}

			<AddressFormModal
				open={showAddModal}
				editing={Boolean(editingAddress)}
				formData={formData}
				onClose={closeModal}
				onChange={setFormData}
				onSubmit={handleSubmit}
			/>

			<ConfirmDialog
				open={Boolean(addressToDelete)}
				title='Удалить адрес?'
				description='Это действие нельзя отменить.'
				confirmLabel='Удалить'
				variant='danger'
				onConfirm={handleConfirmDelete}
				onCancel={() => setAddressToDelete(null)}
			/>

			<div className='mt-8 text-center'>
				<Link href='/profile' className='text-primary font-medium hover:underline'>
					← Вернуться в профиль
				</Link>
			</div>
		</div>
	);
};

export default AddressesPage;
