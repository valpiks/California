'use client';

import EmptyState from '@/components/ui/EmptyState';
import type { ReactNode } from 'react';

interface AdminEmptyStateProps {
	icon?: ReactNode;
	title: string;
	description: string;
	action?: ReactNode;
}

const AdminEmptyState = ({
	icon,
	title,
	description,
	action,
}: AdminEmptyStateProps) => {
	return (
		<EmptyState
			icon={icon}
			title={title}
			description={description}
			action={action}
			compact
		/>
	);
};

export default AdminEmptyState;
