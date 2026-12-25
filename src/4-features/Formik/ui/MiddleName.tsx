import { Checkbox, FormControlLabel, TextField } from '@mui/material';
import { useFormikContext } from 'formik';
import type { FormValues } from '../model';

export const MiddleName = () => {
    const { values, handleChange, handleBlur, errors, touched } = useFormikContext<FormValues>();
    const error = touched.middleName ? errors.middleName : undefined;

    return (
        <>
            <FormControlLabel
                control={
                    <Checkbox
                        name="isMiddleNameRequired"
                        checked={values.isMiddleNameRequired}
                        onChange={handleChange}
                    />
                }
                label="Отчество"
            />
            {values.isMiddleNameRequired && (
                <TextField
                    name="middleName"
                    value={values.middleName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    sx={{ width: '100%', mb: 2 }}
                    label="Отчество"
                    variant="outlined"
                    error={!!error}
                    helperText={error}
                />
            )}
        </>
    );
};
