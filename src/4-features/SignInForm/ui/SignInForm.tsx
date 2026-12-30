import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Container, TextField, Typography } from '@mui/material';
import type { FC } from 'react';
import { Controller, FormProvider, useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { ROUTES } from '6-shared/config';
import { parseErrorMessageWithZod } from '6-shared/lib/common';
import { useAuthContext } from '6-shared/model/authContext';
import { useSignInApi } from '../api';
import type { SignInFormValues } from '../model';
import { signInSchema } from '../model';

export const SignInForm: FC = () => {
    const form = useForm<SignInFormValues>({
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onChange',
        resolver: zodResolver(signInSchema),
    });

    const {
        formState: { errors, isValid, isSubmitted },
        control,
        handleSubmit,
    } = form;

    const { mutateAsync, isPending } = useSignInApi();

    const { login } = useAuthContext();

    const navigate = useNavigate();
    const location = useLocation();

    const handleSignUp = () => {
        navigate(ROUTES.SignUp);
    };

    const submitHandler = async (formValues: SignInFormValues) => {
        try {
            const response = await mutateAsync(formValues);

            if ('user' in response) {
                login({
                    refreshToken: '',
                    accessToken: response.accessToken,
                    userId: response.user.id,
                    name: response.user.email,
                });

                navigate(location?.state?.from || ROUTES.Main);
            }
        } catch (error) {
            toast.error(parseErrorMessageWithZod(error, 'Неизвестная ошибка при аунтефикации'));
        }
    };

    return (
        <FormProvider {...form}>
            <Box component="form" onSubmit={handleSubmit(submitHandler)}>
                <Typography variant="h2" align="center" sx={{ mb: 6 }}>
                    SignIn Form
                </Typography>
                <Container sx={{ display: 'flex', flexFlow: 'column', justifyContent: 'center' }} maxWidth="sm">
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

                    <Button loading={isPending} variant={'text'} onClick={handleSignUp}>
                        Зарегистрироваться
                    </Button>
                    <Button loading={isPending} disabled={isSubmitted && !isValid} type="submit" variant="contained">
                        Войти
                    </Button>
                </Container>
            </Box>
        </FormProvider>
    );
};
