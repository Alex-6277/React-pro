import { Tasks } from 'features/tasks';
import css from './TaskWidget.module.css';

export function TaskWidget() {

    return <div className={css.taskWidget}>
        <Tasks/>
    </div>
}