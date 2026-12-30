import type { MouseEvent } from 'react';
import { useEffect, useState } from 'react';
import type { FilterType } from '6-shared/ui/filterButton/index';
import css from './FilterButton.module.css';

type Props = {
    title: string;
    list: { title: string; value: unknown }[];
    onChange: (value: FilterType) => void;
};

export function FilterButton({ title, list, onChange }: Props) {
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

    function handleClick({ target }: MouseEvent | globalThis.MouseEvent) {
        if (!(target instanceof HTMLButtonElement)) return setAnchorEl(null);
        if (target.id !== 'filterButton') return setAnchorEl(null);
        setAnchorEl((s) => (s ? null : target));
    }

    useEffect(() => {
        document.addEventListener('click', handleClick);
        return () => {
            document.removeEventListener('click', handleClick);
        };
    }, []);

    function handleChange(f: unknown) {
        return function () {
            onChange(f as FilterType);
            handleClose();
        };
    }

    function handleClose() {
        setAnchorEl(null);
    }

    return (
        <div className={css.filterInputWrapper}>
            <button id={'filterButton'} className={css.filterButton} title={title}>
                {/*{`Вывести: ${title}`}*/}
                <svg
                    viewBox="64 64 896 896"
                    focusable="false"
                    data-icon="filter"
                    width="1em"
                    height="1em"
                    fill="currentColor"
                    aria-hidden="true"
                >
                    <path d="M349 838c0 17.7 14.2 32 31.8 32h262.4c17.6 0 31.8-14.3 31.8-32V642H349v196zm531.1-684H143.9c-24.5 0-39.8 26.7-27.5 48l221.3 376h348.8l221.3-376c12.1-21.3-3.2-48-27.7-48z" />
                </svg>
            </button>

            <div className={css.filterMenu} aria-hidden={!anchorEl}>
                {list.map((f) => (
                    <div
                        key={f.value as string}
                        className={css.filterItem}
                        aria-selected={f.title === title}
                        onClick={handleChange(f.value)}
                    >
                        {f.title}
                    </div>
                ))}
            </div>
            {/*<Popover anchorEl={} visible={visible} onClose={handleClose}>*/}
            {/*    <div>*/}
            {/*        {list.map((f) =>*/}
            {/*            <div key={f.value as string}*/}
            {/*                 className={css.filterItem}*/}
            {/*                 aria-selected={f.title === title}*/}
            {/*                 onClick={handleChange(f.value)}>*/}
            {/*                {f.title}*/}
            {/*            </div>*/}
            {/*        )}*/}
            {/*    </div>*/}
            {/*</Popover>*/}
        </div>
    );
}
