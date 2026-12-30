import { z } from 'zod';
import { getDuplicateIndexes } from '6-shared/lib/forms';

export const signUpSchema = z
    .object({
        name: z.string().min(3, { message: 'Имя не может быть короче 3 символов' }),
        email: z.email(),
        links: z.array(z.object({ value: z.url({ message: 'Некорректный URL' }) })).superRefine((links, ctx) => {
            const items = links.map(({ value }) => value.toLowerCase());
            getDuplicateIndexes(items)
                .filter((index) => items[index])
                .forEach((index) => {
                    ctx.addIssue({
                        path: [index, 'value'],
                        code: 'custom',
                        message: 'Такая ссылка уже добавлена',
                    });
                });
        }),
        password: z.string().min(6, { message: 'Пароль не может быть короче 6 символов' }),
        confirmPassword: z.string().min(6, { message: 'Пароль подтверждения не может быть короче 6 символов' }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Пароли не совпадают',
        path: ['confirmPassword'],
    });
