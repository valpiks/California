'use client';

import Input from '@/components/ui/Input';
import Notice from '@/components/ui/Notice';
import { extractErrorMessage } from '@/lib/api/client';
import { useState } from 'react';

const ContactFormSection = () => {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		subject: '',
		message: '',
	});
	const [message, setMessage] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setMessage(null);
		setError(null);
		setIsSubmitting(true);

		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});

			if (!response.ok) {
				throw new Error(await extractErrorMessage(response));
			}

			setMessage('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
			setFormData({ name: '', email: '', subject: '', message: '' });
		} catch (submitError) {
			setError(
				submitError instanceof Error
					? submitError.message
					: 'Не удалось отправить сообщение',
			);
		} finally {
			setIsSubmitting(false);
		}
	};

	const handleChange = (field: string, value: string) => {
		setFormData(prev => ({ ...prev, [field]: value }));
	};

	return (
		<section className='container mx-auto py-12 md:py-16 px-4'>
			<div className='max-w-2xl mx-auto'>
				<div className='text-center mb-8'>
					<h2 className='text-2xl md:text-3xl font-bold mb-4'>Напишите нам</h2>
					<p className='text-muted-foreground text-sm md:text-base'>
						Заполните форму ниже, и мы получим ваше сообщение
					</p>
				</div>

				{message && (
					<div className='mb-6'>
						<Notice message={message} variant='success' />
					</div>
				)}
				{error && (
					<div className='mb-6'>
						<Notice message={error} variant='error' />
					</div>
				)}

				<form onSubmit={handleSubmit} className='space-y-6'>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
						<Input
							id='name'
							name='name'
							type='text'
							placeholder='Ваше имя'
							value={formData.name}
							onChange={value => handleChange('name', value)}
						/>
						<Input
							id='email'
							name='email'
							type='email'
							placeholder='Email'
							value={formData.email}
							onChange={value => handleChange('email', value)}
						/>
					</div>

					<Input
						id='subject'
						name='subject'
						type='text'
						placeholder='Тема сообщения'
						value={formData.subject}
						onChange={value => handleChange('subject', value)}
					/>

					<div>
						<textarea
							id='message'
							name='message'
							placeholder='Ваше сообщение'
							value={formData.message}
							onChange={e => handleChange('message', e.target.value)}
							className='rounded-md py-2 md:py-3 px-3 md:px-4 focus:outline-2 outline-primary/50 bg-secondary/80 w-full font-medium text-sm md:text-base resize-vertical min-h-[120px]'
							required
						/>
					</div>

					<button
						type='submit'
						disabled={isSubmitting}
						className='w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-6 rounded-2xl text-sm md:text-base transition-colors'
					>
						{isSubmitting ? 'Отправка...' : 'Отправить сообщение'}
					</button>
				</form>
			</div>
		</section>
	);
};

export default ContactFormSection;
