'use client';

import type { ReactNode } from 'react';

interface AdminPageHeaderProps {
	title: string;
	description?: string;
	action?: ReactNode;
}

const AdminPageHeader = ({
	title,
	description,
	action,
}: AdminPageHeaderProps) => {
	return (
		<div className='flex flex-col gap-4 md:flex-row md:items-start md:justify-between'>
			<div>
				<h1 className='text-3xl font-bold'>{title}</h1>
				{description ? (
					<p className='mt-1 text-muted-foreground'>{description}</p>
				) : null}
			</div>
			{action ? <div className='shrink-0'>{action}</div> : null}
		</div>
	);
};

export default AdminPageHeader;
