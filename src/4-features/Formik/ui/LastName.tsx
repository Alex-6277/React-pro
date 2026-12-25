import { TextField } from '@mui/material';
import { FastField, type FieldProps } from 'formik';
import type { FormValues } from '../model';

export const LastName = () => (
    <FastField name="lastName">
        {({ field, meta }: FieldProps<string, FormValues>) => {
            const error = meta.touched ? meta.error : undefined;

            return (
                <TextField
                    {...field}
                    required
                    sx={{ width: '100%', mb: 4 }}
                    label="Фамилия"
                    variant="outlined"
                    error={!!error}
                    helperText={error}
                />
            );
        }}
    </FastField>
);
