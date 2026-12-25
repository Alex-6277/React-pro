import css from "./Popover.module.css";

type Props = {
    visible: boolean;
    onClose: () => void;
}

export function PopoverBackdrop({ visible, onClose }: Props) {

    if(!visible) return null;

    return (
        <div className={css.popoverBackdrop} onClick={onClose} />
    )
}