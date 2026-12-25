import { TextField } from '@mui/material';

import { useFormContext, useFormState } from 'react-hook-form';
import type { FormValues } from '../model';

export const FirstName = () => {
    const { control, register } = useFormContext<FormValues>();
    const { errors } = useFormState({ control, name: 'firstName', exact: true });
    const { ref, ...field } = register('firstName');
    const error = errors.firstName;

    return (
        <TextField
            {...field}
            inputRef={ref}
            sx={{ mb: 2 }}
            fullWidth
            label="Имя"
            variant="outlined"
            error={!!error}
            helperText={error?.message}
        />
    );
};
