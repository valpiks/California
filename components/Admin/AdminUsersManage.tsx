'use client';

import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import AdminEmptyState from '@/components/Admin/AdminEmptyState';
import AdminLoadingState from '@/components/Admin/AdminLoadingState';
import AdminStatusBadge from '@/components/Admin/AdminStatusBadge';
import {
	adminDangerButtonClass,
	adminEditButtonClass,
	adminPanelClass,
} from '@/components/Admin/adminStyles';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Notice from '@/components/ui/Notice';
import { useAdminApi } from '@/lib/useAdminApi';
import { IconTrash, IconUsers } from '@tabler/icons-react';
import { useCallback, useEffect, useState } from 'react';

interface User {
	id: number;
	name: string;
	email: string;
	role: 'USER' | 'ADMIN';
	createdAt: string;
	_count?: {
		orders: number;
		reviews: number;
	};
}

const AdminUsers = () => {
	const {
		data: users,
		fetchData,
		updateItem,
		deleteItem,
		loading,
		error,
	} = useAdminApi<User>('/users');
	const [userToDelete, setUserToDelete] = useState<User | null>(null);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);

	const memoizedFetchData = useCallback(() => {
		fetchData();
	}, [fetchData]);

	useEffect(() => {
		memoizedFetchData();
	}, [memoizedFetchData]);

	const handleRoleChange = async (user: User) => {
		const newRole = user.role === 'USER' ? 'ADMIN' : 'USER';
		const result = await updateItem(String(user.id), { role: newRole });
		if (result) {
			setNotice({ type: 'success', message: 'Роль пользователя обновлена' });
		}
	};

	const handleDelete = async () => {
		if (!userToDelete) {
			return;
		}

		const isDeleted = await deleteItem(String(userToDelete.id));
		if (isDeleted) {
			setNotice({ type: 'success', message: 'Пользователь удален' });
			setUserToDelete(null);
		}
	};

	return (
		<div className='space-y-6'>
			<AdminPageHeader title={`Пользователи (${users.length})`} />
			{notice && <Notice message={notice.message} variant={notice.type} />}
			{error && <Notice message={error} variant='error' />}

			{loading ? (
				<AdminLoadingState message='Загрузка пользователей...' />
			) : users.length === 0 ? (
				<AdminEmptyState
					icon={<IconUsers className='h-8 w-8' />}
					title='Пользователи не найдены'
					description='Когда пользователи зарегистрируются, они появятся здесь.'
				/>
			) : (
				<div className={`${adminPanelClass} overflow-x-auto`}>
					<table className='w-full text-sm'>
						<thead>
							<tr className='border-b border-border'>
								<th className='text-left p-3'>Имя</th>
								<th className='text-left p-3'>Email</th>
								<th className='text-left p-3'>Роль</th>
								<th className='text-left p-3'>Статистика</th>
								<th className='text-left p-3'>Дата регистрации</th>
								<th className='text-left p-3'>Действия</th>
							</tr>
						</thead>
						<tbody>
							{users.map(user => (
								<tr
									key={user.id}
									className='border-b border-border hover:bg-muted/50'
								>
									<td className='p-3 font-medium'>{user.name}</td>
									<td className='p-3 text-muted-foreground'>{user.email}</td>
									<td className='p-3'>
										<div className='flex gap-2 items-center'>
											<AdminStatusBadge
												label={user.role === 'ADMIN' ? 'Администратор' : 'Пользователь'}
												tone={user.role === 'ADMIN' ? 'warning' : 'info'}
											/>
											<button
												onClick={() => handleRoleChange(user)}
												className={adminEditButtonClass}
											>
												Изменить
											</button>
										</div>
									</td>
									<td className='p-3 text-muted-foreground text-xs'>
										{user._count ? (
											<div className='flex flex-wrap gap-2'>
												<AdminStatusBadge
													label={`Заказов: ${user._count.orders}`}
													tone='neutral'
												/>
												<AdminStatusBadge
													label={`Отзывов: ${user._count.reviews}`}
													tone='neutral'
												/>
											</div>
										) : null}
									</td>
									<td className='p-3 text-muted-foreground'>
										{new Date(user.createdAt).toLocaleDateString('ru-RU')}
									</td>
									<td className='p-3'>
										<button
											onClick={() => setUserToDelete(user)}
											className={adminDangerButtonClass}
										>
											<IconTrash className='w-4 h-4' />
											Удалить
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}

			<ConfirmDialog
				open={Boolean(userToDelete)}
				title='Удалить пользователя?'
				description='Это действие нельзя отменить.'
				confirmLabel='Удалить'
				variant='danger'
				onConfirm={handleDelete}
				onCancel={() => setUserToDelete(null)}
			/>
		</div>
	);
};

export default AdminUsers;
