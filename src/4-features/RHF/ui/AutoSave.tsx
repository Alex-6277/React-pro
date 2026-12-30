import CheckIcon from '@mui/icons-material/Check';
import { Alert } from '@mui/material';
import { useEffect, useRef, useState } from 'react';
import { useFormState, useWatch } from 'react-hook-form';
import { FORMS_LS_KEY } from '6-shared/config';
import { saveToLocaleStorage } from '6-shared/lib/localStorage';
import { FORM_LS_KEY } from '../config';

interface AutoSaveProps {
    throttleMs: number;
}

export const AutoSave = ({ throttleMs }: AutoSaveProps) => {
    const values = useWatch();
    const { isDirty } = useFormState();
    const stringifiedValues = JSON.stringify(values);

    const [showAutoSaveMsg, setShowAutoSaveMsg] = useState(false);

    const lastValuesRef = useRef(values);
    const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const messageTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    useEffect(() => {
        return () => {
            clearTimeout(saveTimeoutRef.current);
            clearTimeout(messageTimeoutRef.current);
            saveTimeoutRef.current = undefined;
            messageTimeoutRef.current = undefined;
        };
    }, []);

    useEffect(() => {
        lastValuesRef.current = JSON.parse(stringifiedValues);

        if (!isDirty || saveTimeoutRef.current !== undefined) {
            return;
        }

        saveTimeoutRef.current = setTimeout(() => {
            saveToLocaleStorage({
                state: lastValuesRef.current,
                key: FORMS_LS_KEY,
                subTitle: FORM_LS_KEY,
            });

            saveTimeoutRef.current = undefined;

            setShowAutoSaveMsg(true);
            clearTimeout(messageTimeoutRef.current);
            messageTimeoutRef.current = setTimeout(() => setShowAutoSaveMsg(false), 500);
        }, throttleMs);
    }, [isDirty, stringifiedValues, throttleMs]);

    return (
        showAutoSaveMsg && (
            <Alert sx={{ mb: 2 }} icon={<CheckIcon fontSize="inherit" />} severity="info">
                Данные формы сохранены
            </Alert>
        )
    );
};
