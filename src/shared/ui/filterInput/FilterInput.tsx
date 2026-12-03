import { useState } from "react";
import type { FilterType } from "shared/ui/filterInput/index";
import { Popover } from "shared/ui/popover";
import css from "./FilterInput.module.css";

type Props = {
    label: string;
    title: string;
    list: ({ title: string, value: unknown })[];
    onChange: (value: FilterType) => void;
}

export function FilterInput({ label, title, list, onChange }: Props) {
    const [visible, setVisible] = useState(false);

    function handleFocus() {
        setVisible(true);
    }

    function handleChange(f: unknown) {
        return function () {
            onChange(f as FilterType);
            handleClose();
        }
    }

    function handleClose() {
        setVisible(false);
    }

    return <div>
        <div className={css.filterInputWrapper}>
            <label htmlFor={"filterInput"} className={css.filterLabel}>
                {label}
            </label>
            <input id={"filterInput"} className={css.filterInput}
                   value={title}
                   readOnly={true}
                   onFocus={handleFocus}
            />
        </div>
        <Popover visible={visible} onClose={handleClose}>
            <div>
                {list.map((f) =>
                    <div key={f.value as string}
                         className={css.filterItem}
                         aria-selected={f.title === title}
                         onClick={handleChange(f.value)}>
                        {f.title}
                    </div>
                )}
            </div>
        </Popover>
    </div>
}