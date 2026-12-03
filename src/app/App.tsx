import { TaskPage } from 'pages/task';
import css from './App.module.css';

export function App() {
    return (
        <div className={css.appRoot}>
            <TaskPage/>
        </div>
    )
}