import css from "./CheckBox.module.css";

type Props = {
    checked: boolean;
    onClick?: () => void;
}

export function CheckBox({ checked, onClick }: Props) {
    function handleClick() {
        onClick?.();
    }

    return (
        <div role="checkbox"
             className={css.checkbox}
             aria-checked={checked}
             onClick={handleClick}
        >
            <svg
                className={css.checkbox__icon}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke={"currentColor"}
                    strokeWidth="2"
                />
                {checked && (
                    <path
                        d="M7.5 12.5L10.5 15.5L16.5 9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                )}
            </svg>
        </div>
    )
}