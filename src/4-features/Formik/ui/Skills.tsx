import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Button, IconButton, TextField } from '@mui/material';
import { Field, FieldArray, getIn, useFormikContext } from 'formik';
import { useRef } from 'react';
import type { FormValues } from '../model';

interface SkillsProps {
    initialSkillNumber: number;
}

export const Skills = ({ initialSkillNumber }: SkillsProps) => {
    const { values, errors, touched, dirty, setFieldTouched } = useFormikContext<FormValues>();
    const nextSkillNumberRef = useRef(initialSkillNumber);

    return (
        <FieldArray
            name="skills"
            validateOnChange={dirty}
            render={(arrayHelpers) => (
                <>
                    {values.skills.map((skill, index) => {
                        const name = `skills.${index}.value`;
                        const error: string | undefined = touched.skills ? getIn(errors, name) : undefined;

                        return (
                            <Box sx={{ display: 'flex', mb: 2, alignItems: 'flex-start' }} key={skill.id}>
                                <Field
                                    as={TextField}
                                    required
                                    variant="outlined"
                                    name={name}
                                    label={`Навык ${index + 1}`}
                                    sx={{ width: '100%' }}
                                    error={!!error}
                                    helperText={error}
                                />
                                {!!index && (
                                    <IconButton
                                        onClick={() => {
                                            arrayHelpers.remove(index);
                                            void setFieldTouched('skills.0.value', true, false);
                                        }}
                                        sx={{ ml: 2, mt: '12px' }}
                                        color="error"
                                        size="small"
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                )}
                            </Box>
                        );
                    })}

                    <Button
                        onClick={() => {
                            const id = `local:${nextSkillNumberRef.current}`;
                            nextSkillNumberRef.current += 1;
                            arrayHelpers.push({ id, value: '' });
                            void setFieldTouched(`skills.${values.skills.length}.value`, true, false);
                        }}
                        color="primary"
                        sx={{ mb: 4 }}
                        startIcon={<AddIcon />}
                        disabled={Array.isArray(errors.skills) && !!errors.skills.length}
                    >
                        Добавить навык
                    </Button>
                </>
            )}
        />
    );
};
