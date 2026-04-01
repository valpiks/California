'use client';

import type { ReactNode } from 'react';

interface PageLoadingStateProps {
	message?: string;
	icon?: ReactNode;
	fullScreen?: boolean;
}

const PageLoadingState = ({
	message = 'Загрузка...',
	icon,
	fullScreen = false,
}: PageLoadingStateProps) => {
	return (
		<div
			className={`flex items-center justify-center px-4 ${
				fullScreen ? 'min-h-screen' : 'min-h-[60vh]'
			}`}
		>
			<div className='text-center'>
				<div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card shadow-sm'>
					{icon ?? (
						<div className='h-5 w-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary' />
					)}
				</div>
				<p className='text-sm text-muted-foreground'>{message}</p>
			</div>
		</div>
	);
};

export default PageLoadingState;
