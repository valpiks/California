'use client';

interface AdminStatusBadgeProps {
	label: string;
	tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger';
}

const toneClassMap: Record<
	NonNullable<AdminStatusBadgeProps['tone']>,
	string
> = {
	neutral: 'bg-muted text-muted-foreground',
	info: 'bg-blue-50 text-blue-700 border border-blue-200',
	success: 'bg-green-50 text-green-700 border border-green-200',
	warning: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
	danger: 'bg-red-50 text-red-700 border border-red-200',
};

const AdminStatusBadge = ({
	label,
	tone = 'neutral',
}: AdminStatusBadgeProps) => {
	return (
		<span
			className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${toneClassMap[tone]}`}
		>
			{label}
		</span>
	);
};

export default AdminStatusBadge;
