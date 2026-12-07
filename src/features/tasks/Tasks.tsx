import { taskListMock, useTasks } from 'features/tasks';
import type { FilterType } from 'shared/ui/filterInput'
import { config, FilterInput } from 'shared/ui/filterInput'
import type { TaskType } from 'entities/task';
import { TaskCard } from 'entities/task';
import { Notification } from 'shared/ui';
import css from './Tasks.module.css';

export function Tasks() {

    const { filter, list, setFilter, changeChecked, removeTask } = useTasks(taskListMock);

    function handleCheck(task: TaskType) {
        return function () {
            changeChecked(task);
        }
    }

    function handleChangeFilter(value: FilterType) {
        setFilter(value);
    }

    function handleRemove(id: TaskType['id']) {
        removeTask(id);
    }

    function getList() {
        return !list.length
            ? <Notification type={"warning"}>Задачи отсутствуют</Notification>
            : list.map(task => (
                <TaskCard key={task.id} task={task} onCheck={handleCheck(task)} onRemove={handleRemove}/>
            ))
    }

    return <div className={css.taskListContainer}>
        <FilterInput label={"Показать:"}
                     title={config.dict[filter]}
                     list={Object.entries(config.dict).map(([value, title]) => ({ value, title }))}
                     onChange={handleChangeFilter}/>
        {getList()}
    </div>
}