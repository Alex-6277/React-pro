import { taskListMock, useTasks } from 'features/tasks';
import { config, FilterButton } from 'shared/ui/filterButton'
import { TaskCard } from 'entities/task';
import { Notification } from 'shared/ui';
import css from './Tasks.module.css';

export function Tasks() {

    const { filter, list, setFilter, changeChecked, removeTask } = useTasks(taskListMock);

    return <div className={css.tasksContainer}>
        <FilterButton title={config.dict[filter]}
                      list={Object.entries(config.dict).map(([value, title]) => ({ value, title }))}
                      onChange={setFilter}/>
        {!list.length
            ? <Notification type={"warning"}>Задачи отсутствуют</Notification>
            : <div className={css.tasks}>
                {list.map(task => (
                    <TaskCard key={task.id} task={task} onCheck={() => changeChecked(task)} onRemove={removeTask}/>
                ))}
            </div>}
    </div>
}