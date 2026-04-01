'use client';

import Input from '@/components/ui/Input';
import Notice from '@/components/ui/Notice';
import { extractErrorMessage } from '@/lib/api/client';
import { useEffect, useState } from 'react';

interface ProductOption {
	id: string;
	name: string;
}

const initialFormData = {
	productId: '',
	reviewerName: '',
	email: '',
	profession: '',
	content: '',
	rating: '5',
};

const ReviewForm = () => {
	const [products, setProducts] = useState<ProductOption[]>([]);
	const [formData, setFormData] = useState(initialFormData);
	const [notice, setNotice] = useState<{
		type: 'success' | 'error';
		message: string;
	} | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);

	useEffect(() => {
		const loadProducts = async () => {
			try {
				const response = await fetch('/api/products');
				if (!response.ok) {
					return;
				}

				const data = (await response.json()) as ProductOption[];
				setProducts(data);
			} catch {}
		};

		void loadProducts();
	}, []);

	const updateField = (field: keyof typeof initialFormData, value: string) => {
		setFormData(current => ({ ...current, [field]: value }));
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setNotice(null);
		setIsSubmitting(true);

		try {
			const response = await fetch('/api/reviews', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					...formData,
					productId: formData.productId || undefined,
					rating: Number.parseInt(formData.rating, 10),
				}),
			});

			if (!response.ok) {
				throw new Error(await extractErrorMessage(response));
			}

			setFormData(initialFormData);
			setNotice({
				type: 'success',
				message: 'Спасибо! Отзыв отправлен на модерацию.',
			});
		} catch (error) {
			setNotice({
				type: 'error',
				message:
					error instanceof Error ? error.message : 'Не удалось отправить отзыв',
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className='rounded-[2rem] border border-border bg-card/95 p-6 shadow-sm md:p-8 lg:p-10'>
			<div className='mb-6'>
				<h2 className='font-display text-2xl font-bold md:text-3xl'>
					Оставить отзыв
				</h2>
				<p className='mt-2 text-sm text-foreground/70 md:text-base'>
					Расскажи о покупке или общем впечатлении о магазине. После модерации
					отзыв появится на сайте.
				</p>
			</div>

			{notice && (
				<div className='mb-6'>
					<Notice message={notice.message} variant={notice.type} />
				</div>
			)}

			<form onSubmit={handleSubmit} className='space-y-6'>
				<div className='space-y-2'>
					<label className='block text-sm font-medium'>
						Товар
						<span className='ml-1 text-muted-foreground'>(необязательно)</span>
					</label>
					<select
						value={formData.productId}
						onChange={e => updateField('productId', e.target.value)}
						className='w-full rounded-2xl border border-border bg-secondary/80 px-4 py-3 text-sm font-medium outline-none transition-colors focus:border-primary md:text-base'
					>
						<option value=''>Общий отзыв о магазине</option>
						{products.map(product => (
							<option key={product.id} value={product.id}>
								{product.name}
							</option>
						))}
					</select>
				</div>

				<div className='grid gap-4 md:grid-cols-2'>
					<div className='space-y-2'>
						<label className='block text-sm font-medium'>Ваше имя</label>
						<Input
							id='reviewerName'
							name='reviewerName'
							type='text'
							placeholder='Например, Анна'
							value={formData.reviewerName}
							onChange={value => updateField('reviewerName', value)}
							required
							additionalClasses='rounded-2xl border border-border bg-secondary/80'
						/>
					</div>
					<div className='space-y-2'>
						<label className='block text-sm font-medium'>Email</label>
						<Input
							id='email'
							name='email'
							type='email'
							placeholder='name@example.com'
							value={formData.email}
							onChange={value => updateField('email', value)}
							required
							additionalClasses='rounded-2xl border border-border bg-secondary/80'
						/>
					</div>
				</div>

				<div className='grid gap-4 md:grid-cols-[minmax(0,1fr)_180px] md:items-end'>
					<div className='space-y-2'>
						<label className='block text-sm font-medium'>Роль или профессия</label>
						<Input
							id='profession'
							name='profession'
							type='text'
							placeholder='Например, дизайнер, менеджер, студент'
							value={formData.profession}
							onChange={value => updateField('profession', value)}
							required
							additionalClasses='rounded-2xl border border-border bg-secondary/80'
						/>
					</div>
					<div className='space-y-2'>
						<label className='block text-sm font-medium'>Оценка</label>
						<select
							value={formData.rating}
							onChange={e => updateField('rating', e.target.value)}
							className='w-full rounded-2xl border border-border bg-secondary/80 px-4 py-3 text-sm font-semibold outline-none transition-colors focus:border-primary md:text-base'
						>
							{[5, 4, 3, 2, 1].map(rating => (
								<option key={rating} value={rating}>
									{rating} из 5
								</option>
							))}
						</select>
					</div>
				</div>

				<div className='space-y-2'>
					<label className='block text-sm font-medium'>Ваш отзыв</label>
					<textarea
						value={formData.content}
						onChange={e => updateField('content', e.target.value)}
						placeholder='Поделитесь впечатлением о товаре, сервисе, доставке или общей работе магазина'
						className='min-h-[180px] w-full resize-y rounded-[1.5rem] border border-border bg-secondary/80 px-4 py-4 text-sm font-medium outline-none transition-colors focus:border-primary md:text-base'
						required
					/>
					<p className='text-xs text-muted-foreground'>
						Минимум 20 символов. После модерации отзыв появится на сайте.
					</p>
				</div>

				<button
					type='submit'
					disabled={isSubmitting}
					className='rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:bg-primary/60 md:text-base'
				>
					{isSubmitting ? 'Отправка...' : 'Отправить отзыв'}
				</button>
			</form>
		</div>
	);
};

export default ReviewForm;
