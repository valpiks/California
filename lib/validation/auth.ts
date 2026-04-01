import { z } from 'zod';

export const registerInputSchema = z.object({
	name: z.string().min(6, 'Имя должно содержать минимум 6 символов'),
	email: z.string().email('Неверный email'),
	password: z.string().min(8, 'Пароль должен содержать минимум 8 символов'),
});

export const loginInputSchema = z.object({
	email: z.string().email('Неверный email'),
	password: z.string().min(1, 'Пароль обязателен'),
});

export type RegisterInput = z.infer<typeof registerInputSchema>;
export type LoginInput = z.infer<typeof loginInputSchema>;
