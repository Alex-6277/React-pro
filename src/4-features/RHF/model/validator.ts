import { z } from 'zod';
import { getDuplicateIndexes } from '6-shared/lib/forms';

export const validationSchema = z
    .object({
        firstName: z.string().trim().min(1, 'Имя обязательно'),
        lastName: z.string().trim().min(1, 'Фамилия обязательна'),
        isMiddleNameRequired: z.boolean(),
        middleName: z.string().trim().optional(),
        skills: z
            .array(z.object({ value: z.string().trim().min(1, 'Навык не может быть пустым') }))
            .min(1, 'Добавьте хотя бы один навык')
            .superRefine((skills, ctx) => {
                const names = skills.map(({ value }) => value.toLowerCase());
                getDuplicateIndexes(names)
                    .filter((index) => names[index])
                    .forEach((index) => {
                        ctx.addIssue({
                            path: [index, 'value'],
                            code: 'custom',
                            message: 'Такой навык уже добавлен',
                        });
                    });
            }),
    })
    .refine(({ isMiddleNameRequired, middleName }) => !isMiddleNameRequired || !!middleName, {
        path: ['middleName'],
        message: 'Отчество обязательно',
    });
