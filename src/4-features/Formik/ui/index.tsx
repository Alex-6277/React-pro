import { Box, Button, Container, Divider, Typography } from '@mui/material';
import { Form, Formik, type FormikHelpers } from 'formik';
import { useMemo, useState } from 'react';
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

export const FormikForm = () => {
    const [resetCount, setResetCount] = useState(0);

    const navigate = useNavigate();

    const { initialValues, nextSkillNumber, hasRestoredDraft } = useMemo(() => {
        const valuesFromLS = loadFromLS<FormValues>({
            key: FORMS_LS_KEY,
            subTitle: FORM_LS_KEY,
        });

        const initialValues = createInitialsValues(valuesFromLS);
        const nextSkillNumber = initialValues.skills.reduce((nextNumber, { id }) => {
            const match = /^local:(\d+)$/.exec(id);
            return match ? Math.max(nextNumber, Number(match[1]) + 1) : nextNumber;
        }, 0);

        return { initialValues, nextSkillNumber, hasRestoredDraft: valuesFromLS !== undefined };
    }, []);

    const canClearRestoredDraft = hasRestoredDraft && resetCount === 0;

    const submitHandler = async (formValues: FormValues) => {
        try {
            await formHandler(formValues);

            toast.success('Форма успешно отправлена');

            navigate('/');
        } catch (error) {
            toast.error(parseErrorMessageWithZod(error));
        }
    };

    const resetHandler = (resetForm: FormikHelpers<FormValues>['resetForm']) => {
        resetForm({ values: createInitialsValues() });
        clearLS({ key: FORMS_LS_KEY, subTitle: FORM_LS_KEY });
        setResetCount((prev) => prev + 1);
    };

    return (
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={submitHandler}>
            {({ isSubmitting, isValidating, isValid, dirty, resetForm }) => (
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexFlow: 'column',
                    }}
                >
                    <Typography variant="h4" sx={{ mb: 4 }}>
                        Formik form
                    </Typography>
                    <Container maxWidth="sm" sx={{ width: '100%' }}>
                        <Form>
                            <FirstName />
                            <MiddleName />
                            <LastName />

                            <Divider variant="middle" sx={{ mb: 4 }} />
                            <Skills initialSkillNumber={nextSkillNumber} />

                            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 2 }}>
                                <Button
                                    onClick={() => {
                                        resetHandler(resetForm);
                                    }}
                                    type="button"
                                    variant="outlined"
                                    disabled={isSubmitting || (!dirty && !canClearRestoredDraft)}
                                >
                                    Очистить форму
                                </Button>
                                <Button
                                    loading={isSubmitting}
                                    disabled={!isValid || isValidating || isSubmitting || !dirty}
                                    type="submit"
                                    variant="contained"
                                >
                                    Отправить
                                </Button>
                            </Box>
                            <AutoSave key={resetCount} throttleMs={1000} />
                            <LostDataModal />
                        </Form>
                    </Container>
                </Box>
            )}
        </Formik>
    );
};
