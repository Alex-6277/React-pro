import { TextField } from '@mui/material';

import { Controller, useFormContext } from 'react-hook-form';
import type { FormValues } from '../model';

export const LastName = () => {
    const { control } = useFormContext<FormValues>();

    return (
        <Controller
            name="lastName"
            control={control}
            render={({ field, fieldState }) => (
                <TextField
                    {...field}
                    sx={{ mb: 2 }}
                    fullWidth
                    label="Фамилия"
                    variant="outlined"
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                />
            )}
        />
    );
};
