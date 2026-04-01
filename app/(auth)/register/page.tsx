'use client';

import AuthForm from '@/components/Auth/AuthForm';
import Notice from '@/components/ui/Notice';
import PageLoadingState from '@/components/ui/PageLoadingState';
import { useAuth } from '@/providers/AuthProvider';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

const Register = () => {
	const { setUser, setIsAuthenticated, isLoading: authLoading } = useAuth();
	const router = useRouter();
	const searchParams = useSearchParams();
	const [error, setError] = useState<string | null>(null);
	const [submitting, setSubmitting] = useState(false);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setError(null);
		setSubmitting(true);
		const formData = new FormData(e.currentTarget);
		const body = {
			name: formData.get('name')?.toString() ?? '',
			email: formData.get('email')?.toString() ?? '',
			password: formData.get('password')?.toString() ?? '',
		};

		try {
			const response = await fetch('/api/auth/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(body),
			});

			const data = await response.json();

			if (!response.ok) {
				setError(data.error || 'Ошибка регистрации');
				return;
			}

			if (data.user) {
				setUser(data.user);
				setIsAuthenticated(true);
				const nextPath = searchParams.get('next');
				const safeNextPath =
					nextPath && nextPath.startsWith('/') ? nextPath : null;
				router.replace(
					data.user.role === 'ADMIN'
						? '/admin/dashboard'
						: safeNextPath || '/profile',
				);
				router.refresh();
			} else {
				setError('Не удалось зарегистрироваться');
			}
		} catch {
			setError('Ошибка сети при регистрации');
		} finally {
			setSubmitting(false);
		}
	};

	if (authLoading) {
		return <PageLoadingState fullScreen message='Проверяем авторизацию...' />;
	}

	if (submitting) {
		return <PageLoadingState fullScreen message='Создаем аккаунт...' />;
	}

	return (
		<AuthForm
			type='register'
			handleSubmit={handleSubmit}
			submitting={submitting}
			notice={error ? <Notice message={error} variant='error' /> : null}
		/>
	);
};

export default Register;
