import { memo, useCallback } from 'react';
import type { TaskType } from '5-entities/task';
import { CancelIcon, CheckBox } from '6-shared/ui';
import css from './Task.module.css';

type Props = {
    task: TaskType;
    onCheck: (task: TaskType) => void;
    onRemove: (id: TaskType['id']) => void;
};

export const TaskCard = memo(function ({ task, onCheck, onRemove }: Props) {
    const handleCheck = useCallback(() => {
        onCheck(task);
    }, [task]);

    const handleRemove = useCallback(() => {
        onRemove(task.id);
    }, [task]);

    return (
        <div className={css.taskCard} onClick={handleCheck}>
            <CheckBox checked={task.completed}/>
            <span>{task.title}</span>
            <CancelIcon className={css.cancelButton} onClick={handleRemove}/>
        </div>
    );
});
