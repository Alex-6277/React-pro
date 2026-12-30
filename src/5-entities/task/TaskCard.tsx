import { memo } from 'react';
import type { TaskType } from '5-entities/task/index';
import { CancelIcon, CheckBox } from '6-shared/ui';
import css from './Task.module.css';

type Props = {
    task: TaskType;
    onCheck: () => void;
    onRemove: (id: TaskType['id']) => void;
};

export const TaskCard = memo(function ({ task, onCheck, onRemove }: Props) {
    function handleCheck() {
        onCheck();
    }

    function handleRemove() {
        onRemove(task.id);
    }

    return (
        <div className={css.taskCard} onClick={handleCheck}>
            <CheckBox checked={task.completed} />
            <span>{task.title}</span>
            <CancelIcon className={css.cancelButton} onClick={handleRemove} />
        </div>
    );
});
