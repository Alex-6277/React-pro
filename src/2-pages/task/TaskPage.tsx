import { TaskWidget } from '3-widgets/tasks';
import css from './TaskPage.module.css';

export function TaskPage() {
    return (
        <div className={css.taskPage}>
            <h2>Мои задачи:</h2>
            <TaskWidget />
        </div>
    );
}
