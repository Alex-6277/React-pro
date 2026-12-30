import { z } from 'zod';

export const subscriberSchema = z
    .object({
        email: z.email({ message: 'Некорректный Email' }),
        emails: z.array(z.object({ value: z.email() })),
        // .superRefine((emails, ctx) => {
        //     const items = emails.map(({ value }) => value.toLowerCase());
        //     getDuplicateIndexes(items)
        //         .filter((index) => items[index])
        //         .forEach((index) => {
        //             ctx.addIssue({
        //                 path: [index, 'value'],
        //                 code: 'custom',
        //                 message: 'Email уже подписан',
        //             });
        //         });
        // })
    })
    .refine((data) => !data.emails.some((e) => e.value === data.email), {
        message: 'Такой email уже подписан',
        path: ['email'],
    });
