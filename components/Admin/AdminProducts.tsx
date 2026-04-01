'use client';

import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import AdminEmptyState from '@/components/Admin/AdminEmptyState';
import AdminLoadingState from '@/components/Admin/AdminLoadingState';
import AdminStatusBadge from '@/components/Admin/AdminStatusBadge';
import {
	adminDangerButtonClass,
	adminEditButtonClass,
	adminInputClass,
	adminPanelClass,
	adminPrimaryButtonClass,
	adminSecondaryButtonClass,
} from '@/components/Admin/adminStyles';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Notice from '@/components/ui/Notice';
import { extractErrorMessage } from '@/lib/api/client';
import { useAdminApi } from '@/lib/useAdminApi';
import { formatPrice } from '@/lib/utils/format';
import {
	IconEdit,
	IconPackage,
	IconPlus,
	IconSearch,
	IconTrash,
	IconX,
} from '@tabler/icons-react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';

interface Product {
	id: string;
	name: string;
	description: string;
	price: number;
	stock: number;
	categoryId: number;
	imageUrl: string;
	isNew: boolean;
	isHot: boolean;
	category: { id: number; name: string };
}

interface Category {
	id: number;
	name: string;
}

const initialFormData = {
	name: '',
	description: '',
	price: '',
	stock: '',
	categoryId: '',
	imageUrl: '',
	isNew: false,
	isHot: false,
};

const uploadProductImage = async (file: File) => {
	const formData = new FormData();
	formData.append('file', file);

	const response = await fetch('/api/admin/uploads/product-image', {
		method: 'POST',
		body: formData,
	});

	if (!response.ok) {
		throw new Error(await extractErrorMessage(response));
	}

	return (await response.json()) as { url: string; objectName: string };
};

const AdminProducts = () => {
	const {
		data: products,
		fetchData,
		createItem,
		updateItem,
		deleteItem,
		loading,
		error,
	} = useAdminApi<Product>('/products');
	const {
		data: categories,
		fetchData: fetchCategories,
		error: categoriesError,
	} = useAdminApi<Category>('/categories');

	const [searchTerm, setSearchTerm] = useState('');
	const [showForm, setShowForm] = useState(false);
	const [editingId, setEditingId] = useState<string | null>(null);
	const [productToDelete, setProductToDelete] = useState<Product | null>(null);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);
	const [formData, setFormData] = useState(initialFormData);
	const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
	const [imagePreviewUrl, setImagePreviewUrl] = useState('');
	const [isUploadingImage, setIsUploadingImage] = useState(false);

	const memoizedFetchData = useCallback(() => {
		void fetchData();
		void fetchCategories();
	}, [fetchData, fetchCategories]);

	useEffect(() => {
		memoizedFetchData();
	}, [memoizedFetchData]);

	const filteredProducts = products.filter(product =>
		product.name.toLowerCase().includes(searchTerm.toLowerCase()),
	);

	const resetForm = () => {
		setFormData(initialFormData);
		setEditingId(null);
		setSelectedImageFile(null);
		setImagePreviewUrl('');
	};

	const closeForm = () => {
		setShowForm(false);
		resetForm();
	};

	const openCreateForm = () => {
		resetForm();
		setShowForm(true);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		setNotice(null);

		let imageUrl = formData.imageUrl;

		if (selectedImageFile) {
			setIsUploadingImage(true);
			try {
				const uploadedImage = await uploadProductImage(selectedImageFile);
				imageUrl = uploadedImage.url;
			} catch (error) {
				setNotice({
					type: 'error',
					message:
						error instanceof Error
							? error.message
							: 'Не удалось загрузить изображение товара',
				});
				setIsUploadingImage(false);
				return;
			}
			setIsUploadingImage(false);
		}

		if (!imageUrl) {
			setNotice({
				type: 'error',
				message: 'Загрузи изображение товара перед сохранением',
			});
			return;
		}

		const payload = {
			name: formData.name,
			description: formData.description,
			price: parseFloat(formData.price),
			stock: parseInt(formData.stock, 10) || 0,
			categoryId: parseInt(formData.categoryId, 10),
			imageUrl,
			isNew: formData.isNew,
			isHot: formData.isHot,
		};

		const response = editingId
			? await updateItem(editingId, payload)
			: await createItem(payload as never);

		if (response) {
			setNotice({
				type: 'success',
				message: editingId ? 'Товар обновлен' : 'Товар создан',
			});
			closeForm();
		}
	};

	const handleEdit = (product: Product) => {
		setFormData({
			name: product.name,
			description: product.description,
			price: product.price.toString(),
			stock: product.stock.toString(),
			categoryId: product.categoryId.toString(),
			imageUrl: product.imageUrl,
			isNew: product.isNew,
			isHot: product.isHot,
		});
		setSelectedImageFile(null);
		setImagePreviewUrl(product.imageUrl);
		setEditingId(product.id);
		setShowForm(true);
	};

	const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0] ?? null;
		setSelectedImageFile(file);
		setImagePreviewUrl(file ? URL.createObjectURL(file) : formData.imageUrl);
	};

	const handleDelete = async () => {
		if (!productToDelete) {
			return;
		}

		const isDeleted = await deleteItem(productToDelete.id);
		if (isDeleted) {
			setNotice({ type: 'success', message: 'Товар удален' });
			setProductToDelete(null);
		}
	};

	return (
		<div className='space-y-6'>
			<AdminPageHeader
				title='Товары'
				description='Управление каталогом, остатками и промо-статусами'
				action={
					<button
						onClick={openCreateForm}
						className={adminPrimaryButtonClass}
					>
						<IconPlus className='w-4 h-4' />
						Добавить товар
					</button>
				}
			/>

			{notice && <Notice message={notice.message} variant={notice.type} />}
			{error && <Notice message={error} variant='error' />}
			{categoriesError && <Notice message={categoriesError} variant='error' />}

			{showForm && (
				<div className={adminPanelClass}>
					<div className='flex justify-between items-center mb-4'>
						<h3 className='text-lg font-bold'>
							{editingId ? 'Редактирование товара' : 'Новый товар'}
						</h3>
						<button
							onClick={closeForm}
							className='rounded-lg p-2 hover:bg-muted transition-colors'
						>
							<IconX className='w-5 h-5' />
						</button>
					</div>

					<form onSubmit={handleSubmit} className='space-y-4'>
						<input
							type='text'
							placeholder='Название'
							value={formData.name}
							onChange={e => setFormData({ ...formData, name: e.target.value })}
							className={adminInputClass}
							required
						/>
						<textarea
							placeholder='Описание'
							value={formData.description}
							onChange={e =>
								setFormData({ ...formData, description: e.target.value })
							}
							className={`${adminInputClass} min-h-28`}
						/>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
							<input
								type='number'
								placeholder='Цена'
								value={formData.price}
								onChange={e =>
									setFormData({ ...formData, price: e.target.value })
								}
								className={adminInputClass}
								required
							/>
							<input
								type='number'
								placeholder='Количество'
								value={formData.stock}
								onChange={e =>
									setFormData({ ...formData, stock: e.target.value })
								}
								className={adminInputClass}
							/>
						</div>
						<select
							value={formData.categoryId}
							onChange={e =>
								setFormData({ ...formData, categoryId: e.target.value })
							}
							className={adminInputClass}
							required
						>
							<option value=''>Выберите категорию</option>
							{categories.map(category => (
								<option key={category.id} value={category.id}>
									{category.name}
								</option>
							))}
						</select>
						<div className='space-y-3'>
							<label className='block text-sm font-medium'>
								Изображение товара
							</label>
							<input
								type='file'
								accept='image/*'
								onChange={handleImageChange}
								className={adminInputClass}
							/>
							<p className='text-sm text-muted-foreground'>
								Загрузи файл изображения. Поддерживаются изображения до 5 МБ.
							</p>
							{(imagePreviewUrl || formData.imageUrl) && (
								<div className='overflow-hidden rounded-xl border border-border bg-muted/30 p-3'>
									<Image
										src={imagePreviewUrl || formData.imageUrl}
										alt='Предпросмотр товара'
										className='h-auto max-h-72 w-full rounded-lg object-contain bg-background'
										width={1200}
										height={720}
										unoptimized={Boolean(imagePreviewUrl)}
									/>
								</div>
							)}
						</div>
						<div className='flex flex-wrap gap-4'>
							<label className='flex items-center gap-2'>
								<input
									type='checkbox'
									checked={formData.isNew}
									onChange={e =>
										setFormData({ ...formData, isNew: e.target.checked })
									}
								/>
								Новинка
							</label>
							<label className='flex items-center gap-2'>
								<input
									type='checkbox'
									checked={formData.isHot}
									onChange={e =>
										setFormData({ ...formData, isHot: e.target.checked })
									}
								/>
								Хит
							</label>
						</div>
						<div className='flex gap-3'>
							<button
								type='submit'
								className={adminPrimaryButtonClass}
								disabled={isUploadingImage}
							>
								{isUploadingImage
									? 'Загрузка изображения...'
									: editingId
										? 'Сохранить'
										: 'Создать'}
							</button>
							<button
								type='button'
								onClick={closeForm}
								className={adminSecondaryButtonClass}
							>
								Отмена
							</button>
						</div>
					</form>
				</div>
			)}

			<div className='relative max-w-md'>
				<IconSearch className='absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground' />
				<input
					type='text'
					placeholder='Поиск товаров...'
					value={searchTerm}
					onChange={e => setSearchTerm(e.target.value)}
					className={`${adminInputClass} py-2.5 pl-9 pr-3`}
				/>
			</div>

			{loading ? (
				<AdminLoadingState message='Загрузка товаров...' />
			) : filteredProducts.length === 0 ? (
				<AdminEmptyState
					icon={<IconPackage className='h-8 w-8' />}
					title='Товары не найдены'
					description='Попробуй изменить поиск или добавить первый товар.'
				/>
			) : (
				<div className='overflow-x-auto rounded-2xl border border-border bg-card shadow-sm'>
					<table className='w-full min-w-[760px]'>
						<thead className='bg-muted'>
							<tr>
								<th className='px-4 py-3 text-left'>Название</th>
								<th className='px-4 py-3 text-left'>Категория</th>
								<th className='px-4 py-3 text-left'>Цена</th>
								<th className='px-4 py-3 text-left'>Количество</th>
								<th className='px-4 py-3 text-left'>Статус</th>
								<th className='px-4 py-3 text-left'>Действия</th>
							</tr>
						</thead>
						<tbody className='divide-y divide-border'>
							{filteredProducts.map(product => (
								<tr key={product.id} className='hover:bg-muted/50'>
									<td className='px-4 py-3 font-medium'>{product.name}</td>
									<td className='px-4 py-3'>{product.category.name}</td>
									<td className='px-4 py-3'>
										{formatPrice(product.price)}
									</td>
									<td className='px-4 py-3'>{product.stock}</td>
									<td className='px-4 py-3'>
										<div className='flex flex-wrap gap-1'>
											{product.isNew && (
												<AdminStatusBadge label='Новинка' tone='info' />
											)}
											{product.isHot && (
												<AdminStatusBadge label='Хит' tone='danger' />
											)}
											{!product.isNew && !product.isHot && (
												<AdminStatusBadge label='Обычный' tone='neutral' />
											)}
										</div>
									</td>
									<td className='px-4 py-3'>
										<div className='flex gap-2'>
											<button
												onClick={() => handleEdit(product)}
												className={adminEditButtonClass}
											>
												<IconEdit className='w-4 h-4' />
												Изменить
											</button>
											<button
												onClick={() => setProductToDelete(product)}
												className={adminDangerButtonClass}
											>
												<IconTrash className='w-4 h-4' />
												Удалить
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}

			<ConfirmDialog
				open={Boolean(productToDelete)}
				title='Удалить товар?'
				description='Товар будет удален из админки без возможности восстановления.'
				confirmLabel='Удалить'
				variant='danger'
				onConfirm={handleDelete}
				onCancel={() => setProductToDelete(null)}
			/>
		</div>
	);
};

export default AdminProducts;
