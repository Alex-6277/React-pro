import { TextField } from '@mui/material';
import { useFormikContext } from 'formik';
import type { FormValues } from '../model';

export const FirstName = () => {
    const { values, handleChange, handleBlur, errors, touched } = useFormikContext<FormValues>();

    const error = touched.firstName ? errors.firstName : undefined;

    return (
        <TextField
            value={values.firstName}
            onChange={handleChange}
            name="firstName"
            type="text"
            onBlur={handleBlur}
            label="Имя"
            variant="outlined"
            fullWidth
            error={!!error}
            helperText={error}
            sx={{ mb: 2 }}
        />
    );
};
