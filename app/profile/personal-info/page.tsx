'use client';

import EmptyState from '@/components/ui/EmptyState';
import Notice from '@/components/ui/Notice';
import PageLoadingState from '@/components/ui/PageLoadingState';
import { getProfile, updateProfile } from '@/lib/api/profile';
import type { ProfileFormData, UserProfile } from '@/lib/types/profile';
import { IconInfoCircle, IconMail, IconPhone, IconUser } from '@tabler/icons-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const PersonalInfoPage = () => {
	const [profile, setProfile] = useState<UserProfile | null>(null);
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);
	const [formData, setFormData] = useState<ProfileFormData>({
		name: '',
		email: '',
		phone: '',
	});

	useEffect(() => {
		loadProfile();
	}, []);

	const loadProfile = async () => {
		try {
			const data = await getProfile();
			setProfile(data);
			setFormData({
				name: data.name,
				email: data.email,
				phone: data.phone || '',
			});
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error ? error.message : 'Ошибка при загрузке профиля',
			});
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setSaving(true);

		try {
			const updatedProfile = await updateProfile(formData);
			setProfile(updatedProfile);
			setNotice({ type: 'success', message: 'Профиль успешно обновлен' });
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error
						? error.message
						: 'Произошла ошибка при сохранении профиля',
			});
		} finally {
			setSaving(false);
		}
	};

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleDateString('ru-RU', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
		});
	};

	if (loading) {
		return <PageLoadingState message='Загрузка профиля...' />;
	}

	if (!profile) {
		return (
			<div className='px-4 py-12'>
				<EmptyState
					icon={<IconInfoCircle className='h-8 w-8' />}
					title='Профиль не удалось загрузить'
					description='Попробуйте обновить страницу или вернуться позже.'
				/>
			</div>
		);
	}

	return (
		<div className='container mx-auto py-8 px-4 max-w-2xl'>
			<div className='mb-8'>
				<h1 className='text-3xl font-bold mb-2'>Личная информация</h1>
				<p className='text-muted-foreground'>
					Управляйте своей личной информацией
				</p>
			</div>

			{notice && (
				<div className='mb-6'>
					<Notice message={notice.message} variant={notice.type} />
				</div>
			)}

			<div className='bg-card border border-border rounded-lg p-6 mb-8'>
				<div className='flex items-center gap-4 mb-6'>
					<div className='w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center'>
						<IconUser className='w-8 h-8 text-primary' />
					</div>
					<div>
						<h2 className='text-xl font-semibold'>{profile.name}</h2>
						<p className='text-muted-foreground'>
							Зарегистрирован {formatDate(profile.createdAt)}
						</p>
					</div>
				</div>

				<form onSubmit={handleSubmit} className='space-y-6'>
					<div>
						<label className='block text-sm font-medium mb-2'>Имя</label>
						<div className='relative'>
							<IconUser className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground' />
							<input
								type='text'
								value={formData.name}
								onChange={e =>
									setFormData({ ...formData, name: e.target.value })
								}
								className='w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
								required
							/>
						</div>
					</div>

					<div>
						<label className='block text-sm font-medium mb-2'>Email</label>
						<div className='relative'>
							<IconMail className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground' />
							<input
								type='email'
								value={formData.email}
								onChange={e =>
									setFormData({ ...formData, email: e.target.value })
								}
								className='w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
								required
							/>
						</div>
					</div>

					<div>
						<label className='block text-sm font-medium mb-2'>Телефон</label>
						<div className='relative'>
							<IconPhone className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground' />
							<input
								type='tel'
								value={formData.phone}
								onChange={e =>
									setFormData({ ...formData, phone: e.target.value })
								}
								placeholder='+7 (999) 123-45-67'
								className='w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary'
							/>
						</div>
					</div>

					<div className='flex gap-3 pt-4'>
						<button
							type='submit'
							disabled={saving}
							className='flex-1 bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
						>
							{saving ? 'Сохранение...' : 'Сохранить изменения'}
						</button>
						<button
							type='button'
							onClick={() => {
								setFormData({
									name: profile.name,
									email: profile.email,
									phone: profile.phone || '',
								});
							}}
							className='px-4 py-3 border border-border rounded-lg hover:bg-muted transition-colors'
						>
							Отмена
						</button>
					</div>
				</form>
			</div>

			<div className='bg-card border border-border rounded-lg p-6'>
				<h3 className='text-lg font-semibold mb-4'>Информация об аккаунте</h3>
				<div className='space-y-3 text-sm'>
					<div className='flex justify-between'>
						<span className='text-muted-foreground'>ID пользователя:</span>
						<span className='font-mono'>{profile.id}</span>
					</div>
					<div className='flex justify-between'>
						<span className='text-muted-foreground'>Дата регистрации:</span>
						<span>{formatDate(profile.createdAt)}</span>
					</div>
					<div className='flex justify-between'>
						<span className='text-muted-foreground'>Email подтвержден:</span>
						<span className='text-green-600'>✓ Да</span>
					</div>
				</div>
			</div>

			<div className='mt-8 text-center'>
				<Link
					href='/profile'
					className='text-primary font-medium hover:underline'
				>
					← Вернуться в профиль
				</Link>
			</div>
		</div>
	);
};

export default PersonalInfoPage;
