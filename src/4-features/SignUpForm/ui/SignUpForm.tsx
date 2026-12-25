import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Container, Divider, TextField, Typography } from '@mui/material';
import { type FC, useEffect } from 'react';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { type SignUpFormValues, signUpSchema } from "4-features/SignUpForm/model";
import { useSignUpApi } from "../api/api";
import { parseErrorMessageWithZod } from "6-shared/lib";
import { useAuthContext } from "6-shared/model/authContext";
import { Links } from "./Links";

export const SignUpForm: FC = () => {
    const form = useForm<SignUpFormValues>({
        defaultValues: {
            name: '',
            email: '',
            links: [],
            password: '',
            confirmPassword: '',
        },
        mode: 'onChange',
        resolver: zodResolver(signUpSchema),
    });

    const { mutateAsync, isPending } = useSignUpApi();

    const {
        formState: { errors, isValid, isSubmitted },
        control,
        handleSubmit,
    } = form;

    const { login } = useAuthContext();
    const navigate = useNavigate();

    useEffect(() => {
        console.warn({ errors, isValid, isSubmitted })
    }, [errors, isValid, isSubmitted])

    const submitHandler = async (formValues: SignUpFormValues) => {
        const { confirmPassword, ...values } = formValues;
        try {
            const response = await mutateAsync(values);

            if ('user' in response) {
                login({
                    userId: response.user.id,
                    name: response.user.email,
                });

                navigate('/');
            }
        } catch (error) {
            toast.error(parseErrorMessageWithZod(error, 'Неизвестная ошибка при регистрации'));
        }
    };

    return (
        <FormProvider {...form}>
            <Box component="form" onSubmit={handleSubmit(submitHandler)}>
                <Typography variant="h3" align="center" sx={{ mb: 6 }}>
                    Регистрация
                </Typography>
                <Container sx={{ display: 'flex', flexFlow: 'column', justifyContent: 'center' }} maxWidth="sm">
                    <Controller
                        control={control}
                        name="name"
                        render={({ field }) => (
                            <TextField
                                {...field}
                                fullWidth
                                error={!!errors.name}
                                helperText={errors.name?.message}
                                label="Имя"
                                sx={{ mb: 2 }}
                            />
                        )}
                    />
                    <Controller
                        control={control}
                        name="email"
                        render={({ field }) => (
                            <TextField
                                {...field}
                                fullWidth
                                type="email"
                                error={!!errors.email}
                                helperText={errors.email?.message}
                                label="Email"
                                sx={{ mb: 2 }}
                            />
                        )}
                    />
                    <Controller
                        control={control}
                        name="password"
                        render={({ field }) => (
                            <TextField
                                {...field}
                                fullWidth
                                type="password"
                                autoComplete="current-password"
                                error={!!errors.password}
                                helperText={errors.password?.message}
                                label="Пароль"
                                sx={{ mb: 2 }}
                            />
                        )}
                    />
                    <Controller
                        control={control}
                        name="confirmPassword"
                        render={({ field }) => (
                            <TextField
                                {...field}
                                fullWidth
                                type="password"
                                autoComplete="current-password"
                                error={!!errors.confirmPassword}
                                helperText={errors.confirmPassword?.message}
                                label="Подтвердите пароль"
                                sx={{ mb: 2 }}
                            />
                        )}
                    />

                    <Divider variant="middle" sx={{ mb: 4 }}/>
                    <Links/>

                    <Button loading={isPending} disabled={isSubmitted || !isValid} type="submit" variant="contained">
                        Зарегистрироваться
                    </Button>
                </Container>
            </Box>
        </FormProvider>
    );
};
