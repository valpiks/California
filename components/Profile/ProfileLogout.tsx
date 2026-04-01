'use client';

import { useAuth } from '@/providers/AuthProvider';
import { IconLogout } from '@tabler/icons-react';
import { useState } from 'react';

const ProfileLogout = () => {
	const { logout } = useAuth();
	const [isPending, setIsPending] = useState(false);

	const handleLogout = async () => {
		setIsPending(true);
		await logout();
	};

	return (
		<>
			<hr />
			<button
				onClick={handleLogout}
				disabled={isPending}
				className='inline-flex w-full justify-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm font-semibold text-destructive transition-colors hover:bg-destructive/20 disabled:cursor-not-allowed disabled:opacity-60 md:p-4 md:text-base'
			>
				<IconLogout className='w-4 h-4 md:w-5 md:h-5' />
				{isPending ? 'Выходим...' : 'Выйти из аккаунта'}
			</button>
		</>
	);
};

export default ProfileLogout;
