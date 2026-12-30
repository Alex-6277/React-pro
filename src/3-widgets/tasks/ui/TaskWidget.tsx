import { Tasks, useTasks } from '4-features/tasks';
import { Notification } from '6-shared/ui';
import css from './TaskWidget.module.css';

export function TaskWidget() {
    const { filter, list, isLoading, error, setFilter, changeChecked, removeTask } = useTasks();

    if (isLoading) {
        return <p>Tasks are loading...</p>;
    }

    if (error) {
        return <Notification type={'error'}>{error as string}</Notification>;
    }

    if (!list.length) {
        return <Notification type={'warning'}>Задачи отсутствуют</Notification>;
    }

    return (
        <div className={css.taskWidget}>
            <Tasks
                filter={filter}
                list={list}
                setFilter={setFilter}
                changeChecked={changeChecked}
                removeTask={removeTask}
            />
        </div>
    );
}
