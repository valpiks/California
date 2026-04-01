'use client';

import AdminEmptyState from '@/components/Admin/AdminEmptyState';
import AdminLoadingState from '@/components/Admin/AdminLoadingState';
import AdminPageHeader from '@/components/Admin/AdminPageHeader';
import AdminStatusBadge from '@/components/Admin/AdminStatusBadge';
import {
	adminCardClass,
	adminDangerButtonClass,
	adminEditButtonClass,
	adminSecondaryButtonClass,
} from '@/components/Admin/adminStyles';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Notice from '@/components/ui/Notice';
import { useAdminApi } from '@/lib/useAdminApi';
import { IconMail, IconMailOpened, IconTrash } from '@tabler/icons-react';
import { useCallback, useEffect, useState } from 'react';

interface ContactMessage {
	id: string;
	name: string;
	email: string;
	subject: string;
	message: string;
	isRead: boolean;
	adminReply?: string | null;
	repliedAt?: string | null;
	createdAt: string;
}

const AdminContactMessagesManage = () => {
	const {
		data: messages,
		fetchData,
		updateItem,
		deleteItem,
		loading,
		error,
	} = useAdminApi<ContactMessage>('/contact-messages');
	const [filter, setFilter] = useState<'all' | 'read' | 'unread'>('all');
	const [messageToDelete, setMessageToDelete] = useState<ContactMessage | null>(
		null,
	);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);
	const [replyingMessageId, setReplyingMessageId] = useState<string | null>(null);
	const [replyDraft, setReplyDraft] = useState('');

	const memoizedFetchData = useCallback(() => {
		void fetchData();
	}, [fetchData]);

	useEffect(() => {
		memoizedFetchData();
	}, [memoizedFetchData]);

	const filteredMessages = messages.filter(message => {
		if (filter === 'read') {
			return message.isRead;
		}
		if (filter === 'unread') {
			return !message.isRead;
		}
		return true;
	});

	const handleToggleRead = async (message: ContactMessage) => {
		const response = await updateItem(message.id, {
			isRead: !message.isRead,
		});

		if (response) {
			setNotice({
				type: 'success',
				message: message.isRead
					? 'Сообщение помечено как непрочитанное'
					: 'Сообщение помечено как прочитанное',
			});
		}
	};

	const handleDelete = async () => {
		if (!messageToDelete) {
			return;
		}

		const isDeleted = await deleteItem(messageToDelete.id);
		if (isDeleted) {
			setNotice({ type: 'success', message: 'Сообщение удалено' });
			setMessageToDelete(null);
		}
	};

	const handleOpenReply = (message: ContactMessage) => {
		setReplyingMessageId(message.id);
		setReplyDraft(message.adminReply ?? '');
	};

	const handleSendReply = async (message: ContactMessage) => {
		const response = await updateItem(message.id, {
			adminReply: replyDraft,
		});

		if (response) {
			setNotice({
				type: 'success',
				message: 'Ответ сохранен в админке',
			});
			setReplyingMessageId(null);
			setReplyDraft('');
		}
	};

	return (
		<div className='space-y-6'>
			<div className='space-y-4'>
				<AdminPageHeader
					title='Сообщения'
					description='Заявки и обращения, отправленные через форму связи'
				/>
				<div className='flex gap-2'>
					{(['all', 'unread', 'read'] as const).map(currentFilter => (
						<button
							key={currentFilter}
							onClick={() => setFilter(currentFilter)}
							className={`rounded-xl px-4 py-2.5 text-sm font-semibold ${
								filter === currentFilter
									? 'bg-primary text-white'
									: adminSecondaryButtonClass
							}`}
						>
							{currentFilter === 'all'
								? 'Все'
								: currentFilter === 'unread'
									? 'Непрочитанные'
									: 'Прочитанные'}
						</button>
					))}
				</div>
			</div>

			{notice && <Notice message={notice.message} variant={notice.type} />}
			{error && <Notice message={error} variant='error' />}

			{loading ? (
				<AdminLoadingState message='Загрузка сообщений...' />
			) : filteredMessages.length === 0 ? (
				<AdminEmptyState
					icon={<IconMail className='h-8 w-8' />}
					title='Сообщения не найдены'
					description='Здесь появятся обращения, отправленные через форму связи.'
				/>
			) : (
				<div className='space-y-4'>
					{filteredMessages.map(message => (
						<div key={message.id} className={adminCardClass}>
							<div className='mb-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between'>
								<div className='space-y-1'>
									<h3 className='font-bold'>{message.subject}</h3>
									<p className='text-sm text-muted-foreground'>
										{message.name} • {message.email}
									</p>
									<p className='text-xs text-muted-foreground'>
										{new Date(message.createdAt).toLocaleString('ru-RU')}
									</p>
								</div>
								<AdminStatusBadge
									label={message.isRead ? 'Прочитано' : 'Новое'}
									tone={message.isRead ? 'neutral' : 'info'}
								/>
							</div>

							<p className='mb-4 whitespace-pre-line text-sm text-muted-foreground'>
								{message.message}
							</p>

							{message.adminReply && replyingMessageId !== message.id && (
								<div className='mb-4 rounded-2xl border border-primary/20 bg-primary/5 p-4'>
									<p className='text-sm font-semibold text-primary'>
										Ответ администратора
									</p>
									<p className='mt-2 whitespace-pre-line text-sm text-foreground/80'>
										{message.adminReply}
									</p>
									{message.repliedAt && (
										<p className='mt-2 text-xs text-muted-foreground'>
											Отправлено:{' '}
											{new Date(message.repliedAt).toLocaleString('ru-RU')}
										</p>
									)}
								</div>
							)}

							<div className='flex flex-wrap gap-2'>
								<button
									onClick={() => handleToggleRead(message)}
									className={adminEditButtonClass}
								>
									{message.isRead ? (
										<IconMail className='h-4 w-4' />
									) : (
										<IconMailOpened className='h-4 w-4' />
									)}
									{message.isRead
										? 'Пометить непрочитанным'
										: 'Пометить прочитанным'}
								</button>
								<button
									onClick={() => handleOpenReply(message)}
									className={adminSecondaryButtonClass}
								>
									Ответить
								</button>
								<button
									onClick={() => setMessageToDelete(message)}
									className={adminDangerButtonClass}
								>
									<IconTrash className='h-4 w-4' />
									Удалить
								</button>
							</div>

							{replyingMessageId === message.id && (
								<div className='mt-4 rounded-2xl border border-border bg-muted/20 p-4'>
									<p className='mb-3 text-sm font-semibold'>
										Ответ пользователю
									</p>
									<textarea
										value={replyDraft}
										onChange={e => setReplyDraft(e.target.value)}
										placeholder='Напишите ответ пользователю...'
										className='min-h-[140px] w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary'
									/>
									<div className='mt-3 flex flex-wrap gap-2'>
										<button
											onClick={() => handleSendReply(message)}
											className={adminEditButtonClass}
										>
											Сохранить ответ
										</button>
										<button
											onClick={() => {
												setReplyingMessageId(null);
												setReplyDraft('');
											}}
											className={adminSecondaryButtonClass}
										>
											Отмена
										</button>
									</div>
								</div>
							)}
						</div>
					))}
				</div>
			)}

			<ConfirmDialog
				open={Boolean(messageToDelete)}
				title='Удалить сообщение?'
				description='Сообщение будет удалено без возможности восстановления.'
				confirmLabel='Удалить'
				variant='danger'
				onConfirm={handleDelete}
				onCancel={() => setMessageToDelete(null)}
			/>
		</div>
	);
};

export default AdminContactMessagesManage;
