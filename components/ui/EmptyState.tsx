'use client';

import type { ReactNode } from 'react';

interface EmptyStateProps {
	icon?: ReactNode;
	title: string;
	description: string;
	action?: ReactNode;
	compact?: boolean;
}

const EmptyState = ({
	icon,
	title,
	description,
	action,
	compact = false,
}: EmptyStateProps) => {
	return (
		<div
			className={`rounded-lg border border-dashed border-border bg-card px-6 text-center ${
				compact ? 'py-10' : 'py-12'
			}`}
		>
			{icon ? (
				<div className='mx-auto mb-3 flex h-12 w-12 items-center justify-center text-muted-foreground'>
					{icon}
				</div>
			) : null}
			<p className='font-medium'>{title}</p>
			<p className='mt-2 text-sm text-muted-foreground'>{description}</p>
			{action ? <div className='mt-6'>{action}</div> : null}
		</div>
	);
};

export default EmptyState;
