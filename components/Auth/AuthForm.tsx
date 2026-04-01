import type { ReactNode } from 'react';
import Input from '@/components/ui/Input';
import Link from 'next/link';

interface AuthFormProps {
	type: 'login' | 'register';
	handleSubmit?: (e: React.SubmitEvent<HTMLFormElement>) => void;
	submitting?: boolean;
	notice?: ReactNode;
}

const AuthForm = ({
	type,
	handleSubmit,
	submitting = false,
	notice,
}: AuthFormProps) => {
	const isLogin = type === 'login';

	return (
		<div className='flex flex-col justify-center items-center min-h-[70vh] px-4'>
			<div className='space-y-2 text-center mb-6 max-w-md w-full'>
				<h2 className='font-bold text-xl md:text-2xl'>
					{isLogin ? 'Вход' : 'Регистрация'}
				</h2>
				<p className='text-muted-foreground text-sm md:text-base'>
					{isLogin ? 'Войдите в свой аккаунт' : 'Создайте новый аккаунт'}
				</p>
			</div>
			{notice && <div className='mb-4 max-w-md w-full'>{notice}</div>}
			<form
				onSubmit={handleSubmit}
				className='flex flex-col gap-4 max-w-md w-full'
			>
				{!isLogin && (
					<Input id='name' name='name' type='text' placeholder='Имя' />
				)}
				<Input id='email' name='email' type='email' placeholder='Email' />
				<Input
					id='password'
					name='password'
					type='password'
					placeholder='********'
					isPassword
				/>
				<button
					type='submit'
					disabled={submitting}
					className='text-white font-semibold bg-primary flex rounded-2xl py-2 px-4 justify-center hover:bg-primary/90 text-sm md:text-base disabled:cursor-not-allowed disabled:opacity-60'
				>
					{isLogin
						? submitting
							? 'Входим...'
							: 'Войти'
						: submitting
							? 'Регистрируем...'
							: 'Зарегистрироваться'}
				</button>
			</form>
			<p className='text-muted-foreground mt-6 text-sm md:text-base'>
				{isLogin ? 'Нет аккаунта?' : 'Уже есть аккаунт?'}{' '}
				<Link
					href={isLogin ? '/register' : '/login'}
					className='text-primary hover:underline'
				>
					{isLogin ? 'Регистрация' : 'Вход'}
				</Link>
			</p>
		</div>
	);
};

export default AuthForm;
