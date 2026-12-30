import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Button, IconButton, TextField } from '@mui/material';
import { Controller, useFieldArray, useFormContext, useFormState, useWatch } from 'react-hook-form';
import type { SignUpFormValues } from '../model';

export const Links = () => {
    const { control, trigger } = useFormContext<SignUpFormValues>();
    const {
        fields: linkValues,
        append: linkAppend,
        remove: linkRemove,
    } = useFieldArray<SignUpFormValues>({
        name: 'links',
    });

    const { errors } = useFormState<SignUpFormValues>({
        name: 'links',
    });

    const links = useWatch({ name: 'links', control });

    return (
        <>
            {linkValues.map((link, index) => (
                <Box key={link.id} sx={{ display: 'flex', mb: 2, alignItems: 'flex-start' }}>
                    <Controller
                        name={`links.${index}.value` as const}
                        control={control}
                        rules={{ deps: 'links' }}
                        render={({ field, fieldState }) => (
                            <TextField
                                {...field}
                                sx={{ mb: 2 }}
                                fullWidth
                                label={`Ссылка ${index + 1}`}
                                variant="outlined"
                                error={!!fieldState.error}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    />

                    <IconButton
                        onClick={() => {
                            linkRemove(index);
                            void trigger('links');
                        }}
                        sx={{ ml: 2, mt: '12px' }}
                        color="error"
                        size="small"
                    >
                        <DeleteIcon />
                    </IconButton>
                </Box>
            ))}

            <Button
                disabled={!!errors.links || links.some((link) => !link.value.trim())}
                onClick={() => linkAppend({ value: '' })}
                color="primary"
                sx={{ mb: 4 }}
                startIcon={<AddIcon />}
            >
                Добавить ссылку
            </Button>
        </>
    );
};
