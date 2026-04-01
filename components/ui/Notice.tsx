interface NoticeProps {
	message: string;
	variant?: 'success' | 'error' | 'info';
}

const variantClasses = {
	success: 'border-green-200 bg-green-50 text-green-800',
	error: 'border-red-200 bg-red-50 text-red-800',
	info: 'border-blue-200 bg-blue-50 text-blue-800',
};

const Notice = ({ message, variant = 'info' }: NoticeProps) => {
	return (
		<div className={`rounded-lg border px-4 py-3 text-sm ${variantClasses[variant]}`}>
			{message}
		</div>
	);
};

export default Notice;
