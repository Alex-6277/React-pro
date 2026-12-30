import { Box, Button, Chip, Container, Divider, TextField, Typography } from '@mui/material';
import { Controller, useFieldArray, useFormContext, useFormState, useWatch } from 'react-hook-form';
import { type SubscriberValues } from '4-features/SubscriberForm/model';

export function Subscribers() {
    const { control } = useFormContext<SubscriberValues>();
    const { fields: emailsValues } = useFieldArray<SubscriberValues>({
        name: 'emails',
    });

    const email = useWatch({ name: 'email', control });

    const { errors } = useFormState<SubscriberValues>({
        name: 'email',
    });

    return (
        <>
            {/*<form action={formAction}>*/}
            {/*    <input name="email" type="email" placeholder="Введите email"/>*/}
            {/*    <button type="submit" disabled={isPending}>*/}
            {/*        {isPending ? 'Отправляем...' : 'Подписаться'}*/}
            {/*    </button>*/}
            {/*    {message && <p>{message}</p>}*/}
            {/*</form>*/}
            <Typography variant="h3" align="center" sx={{ mb: 6 }}>
                Подписки
            </Typography>
            <Container sx={{ display: 'flex', flexFlow: 'column', justifyContent: 'center' }} maxWidth="sm">
                <Controller
                    control={control}
                    name="email"
                    render={({ field }) => (
                        <TextField
                            {...field}
                            fullWidth
                            error={!!errors.email}
                            helperText={errors.email?.message}
                            label="Email"
                            sx={{ mb: 2 }}
                        />
                    )}
                />
                <Button
                    type={'submit'}
                    // loading={isPending}
                    disabled={!email || emailsValues.some((e) => e.value === email.trim())}
                    color="primary"
                    sx={{ mb: 2 }}
                >
                    Подписаться
                </Button>

                <Divider variant="middle" sx={{ mb: 2 }} />

                {emailsValues.map((e, index) => (
                    <Box key={e.id} sx={{ display: 'flex', mb: 1, alignItems: 'flex-start' }}>
                        <Controller
                            name={`emails.${index}.value` as const}
                            control={control}
                            rules={{ deps: 'emails' }}
                            render={({ field }) => (
                                <Chip
                                    label={field.value}
                                    variant={'outlined'}
                                    // onDelete={() => emailsRemove(field)}
                                />
                            )}
                        />
                    </Box>
                ))}
            </Container>
        </>
    );
}
