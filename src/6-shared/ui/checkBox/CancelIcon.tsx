import css from './CancelIcon.module.css';

type Props = {
    className?: string;
    onClick: () => void;
}

export function CancelIcon({className = "", onClick}: Props) {
    return (
        <svg
            className={`${css.cancelIcon} ${className}`}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            onClick={onClick}
        >
            <path
                d="M9 9L15 15M15 9L9 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    )
}