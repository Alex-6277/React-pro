import { Checkbox, FormControlLabel, TextField } from '@mui/material';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import type { FormValues } from '../model';

export const MiddleName = () => {
    const { control } = useFormContext<FormValues>();
    const isMiddleNameRequired = useWatch<FormValues>({ name: 'isMiddleNameRequired' });

    return (
        <>
            <Controller
                name="isMiddleNameRequired"
                control={control}
                rules={{ deps: 'middleName' }}
                render={({ field }) => (
                    <FormControlLabel
                        sx={{ mb: 2 }}
                        control={
                            <Checkbox
                                {...field}
                                checked={field.value}
                                onChange={(e) => field.onChange(e.target.checked)}
                            />
                        }
                        label="Требуется отчество"
                    />
                )}
            />

            {isMiddleNameRequired && (
                <Controller
                    name="middleName"
                    control={control}
                    render={({ field, fieldState }) => (
                        <TextField
                            {...field}
                            label="Отчество"
                            fullWidth
                            error={!!fieldState.error}
                            helperText={fieldState.error?.message}
                            sx={{ mb: 2 }}
                        />
                    )}
                />
            )}
        </>
    );
};
