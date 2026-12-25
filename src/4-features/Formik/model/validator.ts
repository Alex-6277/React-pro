import * as yup from 'yup';
import { getDuplicateIndexes } from '6-shared/lib/forms';
import type { FormValues } from './types';

export const validationSchema: yup.ObjectSchema<FormValues> = yup.object({
    firstName: yup.string().trim().required('Имя обязательно'),
    isMiddleNameRequired: yup.boolean().required(), // isMiddleNameRequired: boolean;
    lastName: yup.string().trim().required('Фамилия обязательна'),
    middleName: yup
        .string()
        .trim()
        .when('isMiddleNameRequired', {
            is: true,
            then: (schema) => schema.required('Отчество обязательно'), // yup.string().trim().required('Отчество обязательно')
            otherwise: (schema) => schema.optional().nullable(), // yup.string().trim().optional().nullable()
        }),
    skills: yup
        .array()
        .of(
            yup.object({
                id: yup.string().required(),
                value: yup.string().trim().required('Навык не может быть пустым'),
            }),
        )
        .min(1, 'Добавьте хотя бы один навык')
        .required()
        .test('unique-skills', (skills, context) => {
            const names = skills.map((skill) => skill.value);

            const duplicateErrors = getDuplicateIndexes(names)
                .filter((index) => names[index])
                .map((index) =>
                    context.createError({
                        path: `${context.path}[${index}].value`,
                        message: 'Такой навык уже существует',
                    }),
                );

            return duplicateErrors.length ? new yup.ValidationError(duplicateErrors) : true;
        }),
});
