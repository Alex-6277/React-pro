import type { ComponentPropsWithoutRef } from 'react';
import css from './Popover.module.css';
import { PopoverBackdrop } from './PopoverBackdrop';

type Props = {
    visible: boolean;
    onClose: () => void;
} & ComponentPropsWithoutRef<'div'>;

export function Popover({ visible, children, onClose }: Props) {
    return (
        <>
            <PopoverBackdrop visible={visible} onClose={onClose} />
            <div className={css.popoverContainer} data-visible={visible}>
                {children}
            </div>
        </>
    );
}
