import type { ComponentPropsWithoutRef } from 'react';
import { ErrorIcon } from './ErrorIcon';
import { InfoIcon } from './InfoIcon';
import css from './Notification.module.css';
import { SuccessIcon } from './SuccessIcon';
import { WarningIcon } from './WarningIcon';

type Props = {
    type: 'info' | 'success' | 'warning' | 'error';
} & ComponentPropsWithoutRef<'div'>;

export function Notification({ type, children }: Props) {
    return (
        <div className={css.notification} data-type={type}>
            <div className={css.notificationBkg} data-type={type} />
            {type === 'info' && <InfoIcon />}
            {type === 'success' && <SuccessIcon />}
            {type === 'warning' && <WarningIcon />}
            {type === 'error' && <ErrorIcon />}
            {children}
        </div>
    );
}
