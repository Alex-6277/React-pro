import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button, Container, Divider, Typography } from '@mui/material';
import { useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import { FORMS_LS_KEY } from '6-shared/config';
import { clearLS, loadFromLS, parseErrorMessageWithZod } from '6-shared/lib';
import { formHandler } from '6-shared/lib/forms';
import { FORM_LS_KEY } from '../config';
import { createInitialsValues, type FormValues, validationSchema } from '../model';
import { AutoSave } from './AutoSave';
import { FirstName } from './FirstName';
import { LastName } from './LastName';
import { LostDataModal } from './LostDataModal';
import { MiddleName } from './MiddleName';
import { Skills } from './Skills';

export const RHFForm = () => {
    const navigate = useNavigate();
    const [resetCount, setResetCount] = useState(0);

    const { initialValues, hasRestoredDraft } = useMemo(() => {
        const valuesFromLS = loadFromLS<FormValues>({
            key: FORMS_LS_KEY,
            subTitle: FORM_LS_KEY,
        });

        return {
            initialValues: createInitialsValues(valuesFromLS),
            hasRestoredDraft: valuesFromLS !== undefined,
        };
    }, []);
    const canClearRestoredDraft = hasRestoredDraft && resetCount === 0;

    const form = useForm<FormValues>({
        defaultValues: initialValues,
        mode: 'onChange',
        resolver: zodResolver(validationSchema),
    });

    const { handleSubmit, formState, reset } = form;

    const resetHandler = () => {
        reset(createInitialsValues());
        clearLS({ key: FORMS_LS_KEY, subTitle: FORM_LS_KEY });
        setResetCount((count) => count + 1);
    };

    const submitHandler = async (values: FormValues) => {
        try {
            await formHandler(values);

            toast.success('Форма успешно отправлена');

            clearLS({
                key: FORMS_LS_KEY,
                subTitle: FORM_LS_KEY,
            });

            navigate('/');
        } catch (error) {
            toast.error(parseErrorMessageWithZod(error));
        }
    };

    return (
        <FormProvider {...form}>
            <Box
                component="form"
                sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    flexFlow: 'column',
                }}
                onSubmit={handleSubmit(submitHandler)}
            >
                <Typography variant="h4" sx={{ mb: 4 }}>
                    RHF form
                </Typography>
                <Container maxWidth="sm" sx={{ width: '100%' }}>
                    <FirstName />
                    <MiddleName />

                    <LastName />

                    <Divider variant="middle" sx={{ mb: 4 }} />

                    <Skills />

                    <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2 }}>
                        <Button
                            type="button"
                            variant="outlined"
                            disabled={formState.isSubmitting || (!formState.isDirty && !canClearRestoredDraft)}
                            onClick={resetHandler}
                        >
                            Очистить форму
                        </Button>
                        <Button
                            loading={formState.isSubmitting}
                            disabled={!formState.isValid || formState.isSubmitting}
                            variant="contained"
                            type="submit"
                        >
                            Отправить
                        </Button>
                    </Box>
                    <AutoSave key={resetCount} throttleMs={1000} />
                    <LostDataModal />
                </Container>
            </Box>
        </FormProvider>
    );
};
