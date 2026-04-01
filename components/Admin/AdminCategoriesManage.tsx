'use client';

import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import AdminEmptyState from '@/components/Admin/AdminEmptyState';
import AdminLoadingState from '@/components/Admin/AdminLoadingState';
import {
	adminCardClass,
	adminDangerButtonClass,
	adminInputClass,
	adminPanelClass,
	adminPrimaryButtonClass,
	adminSecondaryButtonClass,
	adminEditButtonClass,
} from '@/components/Admin/adminStyles';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Notice from '@/components/ui/Notice';
import { useAdminApi } from '@/lib/useAdminApi';
import { IconPlus, IconTag, IconX } from '@tabler/icons-react';
import { useCallback, useEffect, useState } from 'react';

interface Category {
	id: number;
	name: string;
	description: string;
	_count?: { products: number };
}

interface CategoryFormData {
	name: string;
	description: string;
}

const initialFormData: CategoryFormData = {
	name: '',
	description: '',
};

const AdminCategories = () => {
	const {
		data: categories,
		fetchData,
		createItem,
		updateItem,
		deleteItem,
		loading,
		error,
	} = useAdminApi<Category>('/categories');
	const [showForm, setShowForm] = useState(false);
	const [editingId, setEditingId] = useState<number | null>(null);
	const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);
	const [formData, setFormData] = useState<CategoryFormData>(initialFormData);

	const memoizedFetchData = useCallback(() => {
		void fetchData();
	}, [fetchData]);

	useEffect(() => {
		memoizedFetchData();
	}, [memoizedFetchData]);

	const closeForm = () => {
		setShowForm(false);
		setEditingId(null);
		setFormData(initialFormData);
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const response = editingId
			? await updateItem(editingId.toString(), formData)
			: await createItem(formData as never);

		if (response) {
			setNotice({
				type: 'success',
				message: editingId ? 'Категория обновлена' : 'Категория создана',
			});
			closeForm();
		}
	};

	const handleEdit = (category: Category) => {
		setFormData({
			name: category.name,
			description: category.description || '',
		});
		setEditingId(category.id);
		setShowForm(true);
	};

	const handleDelete = async () => {
		if (!categoryToDelete) {
			return;
		}

		const isDeleted = await deleteItem(categoryToDelete.id.toString());
		if (isDeleted) {
			setNotice({ type: 'success', message: 'Категория удалена' });
			setCategoryToDelete(null);
		}
	};

	return (
		<div className='space-y-6'>
			<AdminPageHeader
				title='Категории'
				description='Управление разделами каталога и описаниями'
				action={
					<button
						onClick={() => {
							setEditingId(null);
							setFormData(initialFormData);
							setShowForm(true);
						}}
						className={adminPrimaryButtonClass}
					>
						<IconPlus className='w-4 h-4' />
						Добавить категорию
					</button>
				}
			/>

			{notice && <Notice message={notice.message} variant={notice.type} />}
			{error && <Notice message={error} variant='error' />}

			{showForm && (
				<div className={adminPanelClass}>
					<div className='mb-4 flex items-center justify-between'>
						<h3 className='text-lg font-bold'>
							{editingId ? 'Редактирование категории' : 'Новая категория'}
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
						<div className='flex gap-3'>
							<button
								type='submit'
								className={adminPrimaryButtonClass}
							>
								{editingId ? 'Сохранить' : 'Создать'}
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

			{loading ? (
				<AdminLoadingState message='Загрузка категорий...' />
			) : categories.length === 0 ? (
				<AdminEmptyState
					icon={<IconTag className='h-8 w-8' />}
					title='Категории пока не созданы'
					description='Создай первую категорию, чтобы упорядочить каталог.'
				/>
			) : (
				<div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'>
					{categories.map(category => (
						<div
							key={category.id}
							className={adminCardClass}
						>
							<div className='mb-5 flex items-start justify-between gap-4'>
								<div className='min-w-0'>
									<h3 className='text-2xl font-bold leading-tight'>
										{category.name}
									</h3>
									<p className='mt-2 text-base leading-relaxed text-muted-foreground'>
										{category.description || 'Без описания'}
									</p>
								</div>
								<span className='shrink-0 rounded-full bg-muted px-4 py-2 text-sm font-medium text-muted-foreground'>
									{category._count?.products || 0} товаров
								</span>
							</div>
							<div className='flex gap-3'>
								<button
									onClick={() => handleEdit(category)}
									className={adminEditButtonClass}
								>
									Редактировать
								</button>
								<button
									onClick={() => setCategoryToDelete(category)}
									className={adminDangerButtonClass}
								>
									Удалить
								</button>
							</div>
						</div>
					))}
				</div>
			)}

			<ConfirmDialog
				open={Boolean(categoryToDelete)}
				title='Удалить категорию?'
				description='Проверь, что к ней не привязаны важные товары.'
				confirmLabel='Удалить'
				variant='danger'
				onConfirm={handleDelete}
				onCancel={() => setCategoryToDelete(null)}
			/>
		</div>
	);
};

export default AdminCategories;
