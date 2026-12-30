import { useTasks } from '4-features/tasks';
import type { TaskType } from '5-entities/task';
import { TaskCard } from '5-entities/task';
import { Notification } from '6-shared/ui';
import type { FilterType } from '6-shared/ui/filterButton';
import { config, FilterButton } from '6-shared/ui/filterButton';
import css from './Tasks.module.css';

export function Tasks() {
    const { filter, list, setFilter, changeChecked, removeTask } = useTasks();

    function handleCheck(task: TaskType) {
        return function () {
            changeChecked(task);
        };
    }

    function handleChangeFilter(value: FilterType) {
        setFilter(value);
    }

    function handleRemove(id: TaskType['id']) {
        removeTask(id);
    }

    function getList() {
        return !list.length ? (
            <Notification type={'warning'}>Задачи отсутствуют</Notification>
        ) : (
            list.map((task) => (
                <TaskCard key={task.id} task={task} onCheck={handleCheck(task)} onRemove={handleRemove} />
            ))
        );
    }

    return (
        <div className={css.taskListContainer}>
            <FilterButton
                title={config.dict[filter]}
                list={Object.entries(config.dict).map(([value, title]) => ({ value, title }))}
                onChange={handleChangeFilter}
            />
            {getList()}
        </div>
    );
}
