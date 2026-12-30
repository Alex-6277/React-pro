import CheckIcon from '@mui/icons-material/Check';
import { Alert } from '@mui/material';
import { useFormikContext } from 'formik';
import { useEffect, useRef, useState } from 'react';
import { FORMS_LS_KEY } from '6-shared/config';
import { saveToLocaleStorage } from '6-shared/lib';
import { FORM_LS_KEY } from '../config';
import type { FormValues } from '../model';

interface Props {
    throttleMs: number;
}

export const AutoSave = ({ throttleMs }: Props) => {
    const [showAutoSaveMsg, setShowAutoSaveMsg] = useState(false);

    const { values, dirty } = useFormikContext<FormValues>();

    const lastValuesRef = useRef(values);
    const saveTimeoutRef = useRef<number | undefined>(undefined);
    const messageTimeoutRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        return () => {
            console.info('cleanup');
            clearTimeout(saveTimeoutRef.current);
            clearTimeout(messageTimeoutRef.current);
            saveTimeoutRef.current = undefined;
            messageTimeoutRef.current = undefined;
        };
    }, []);

    useEffect(() => {
        lastValuesRef.current = values;

        if (!dirty || saveTimeoutRef.current !== undefined) return;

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
    }, [values, dirty, throttleMs]);

    return (
        showAutoSaveMsg && (
            <Alert sx={{ mb: 2 }} icon={<CheckIcon fontSize="inherit"/>} severity="info">
                Данные формы сохранены
            </Alert>
        )
    );
};
