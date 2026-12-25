import { FormProvider, useForm } from "react-hook-form";
import { subscriberSchema, type SubscriberValues } from "4-features/SubscriberForm/model";
import { zodResolver } from "@hookform/resolvers/zod";
import { useActionState } from "react";
import { toast } from 'react-toastify';
import { Subscribers } from "4-features/SubscriberForm/ui/Subscribers";
import { parseErrorMessageWithZod } from "6-shared/lib";
import { LinearProgress } from "@mui/material";

export function SubscriberForm() {
    const form = useForm<SubscriberValues>({
        defaultValues: {
            email: '',
            emails: []
        },
        mode: 'onChange',
        resolver: zodResolver(subscriberSchema),
    });

    const subscripting = async (prevState: Record<string, any>, formData: Record<string, any>) => {
        console.debug({ prevState })
        // const isValid = subscriberSchema.validate(formData);
        // if (!isValid) {
        //     return { errors: subscriberSchema.getErrors(formData), values: formData };
        // }

        const { email } = formData;
        /** Имитация сетевого запроса */
        const result: { [key: string]: any, type: "success" | "error" } = await new Promise((resolve) =>
            setTimeout(() => {
                if (Math.random() > 0.5) {
                    return resolve({
                        success: false,
                        type: "error",
                        message: `Подписка email ${email} не удалась: ${parseErrorMessageWithZod({ message: "ошибочка на сервере." })}`
                    })
                }
                form.setValue("emails", [{ value: email }, ...form.getValues("emails")])
                form.setValue("email", "")
                return resolve({
                    success: true,
                    type: "success",
                    message: `Email ${email} успешно подписан.`
                });
            }, 2000))

        toast?.[result.type](result.message)
        return result.message
    }

    const [message, formAction, isPending] = useActionState(subscripting, '');

    return (
        <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(formAction)}
            >
                {!!message || isPending && <LinearProgress style={{ width: "100%", height: 4 }}/>}
                <Subscribers/>
            </form>
        </FormProvider>
    );
}