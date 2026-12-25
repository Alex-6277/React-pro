import type { FilterType } from '6-shared/ui/filterButton'
import { config, FilterButton } from '6-shared/ui/filterButton'
import type { TaskType } from '5-entities/task';
import { TaskCard } from '5-entities/task';
import css from './Tasks.module.css';

type Props = {
    filter: FilterType;
    list: TaskType[];
    setFilter: (value: FilterType) => void;
    changeChecked: (task: TaskType) => void;
    removeTask: (id: TaskType['id']) => void;
}

export function Tasks({
                          filter,
                          list,
                          setFilter,
                          changeChecked,
                          removeTask
                      }: Props) {

    return <div className={css.tasksContainer}>
        <FilterButton title={config.dict[filter]}
                      list={Object.entries(config.dict).map(([value, title]) => ({ value, title }))}
                      onChange={setFilter}/>
        <div className={css.tasks}>
            {list.map(task => (
                <TaskCard key={task.id} task={task} onCheck={() => changeChecked(task)} onRemove={removeTask}/>
            ))}
        </div>
    </div>
}