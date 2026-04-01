import { IconAlertTriangle, IconX } from '@tabler/icons-react';

interface ConfirmDialogProps {
	open: boolean;
	title: string;
	description: string;
	confirmLabel?: string;
	cancelLabel?: string;
	variant?: 'danger' | 'default';
	onConfirm: () => void;
	onCancel: () => void;
}

const ConfirmDialog = ({
	open,
	title,
	description,
	confirmLabel = 'Подтвердить',
	cancelLabel = 'Отмена',
	variant = 'default',
	onConfirm,
	onCancel,
}: ConfirmDialogProps) => {
	if (!open) {
		return null;
	}

	return (
		<div className='fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm'>
			<div className='w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-xl'>
				<div className='flex items-start justify-between gap-4 border-b border-border p-5'>
					<div className='flex items-start gap-3'>
						<div
							className={`mt-0.5 rounded-full p-2 ${
								variant === 'danger'
									? 'bg-red-100 text-red-700'
									: 'bg-amber-100 text-amber-700'
							}`}
						>
							<IconAlertTriangle className='h-5 w-5' />
						</div>
						<div>
							<h3 className='text-lg font-semibold'>{title}</h3>
							<p className='mt-1 text-sm text-muted-foreground'>{description}</p>
						</div>
					</div>
					<button
						onClick={onCancel}
						className='rounded-lg p-2 transition-colors hover:bg-muted'
					>
						<IconX className='h-5 w-5' />
					</button>
				</div>
				<div className='flex justify-end gap-3 p-5'>
					<button
						onClick={onCancel}
						className='rounded-lg border border-border px-4 py-2 transition-colors hover:bg-muted'
					>
						{cancelLabel}
					</button>
					<button
						onClick={onConfirm}
						className={`rounded-lg px-4 py-2 font-medium text-white transition-colors ${
							variant === 'danger'
								? 'bg-red-600 hover:bg-red-700'
								: 'bg-primary hover:bg-primary/90'
						}`}
					>
						{confirmLabel}
					</button>
				</div>
			</div>
		</div>
	);
};

export default ConfirmDialog;
