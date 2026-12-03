import { useEffect, useState } from 'react'
import type { TaskType } from 'entities/task';
import type { FilterType } from 'shared/ui/filterInput'

export function useTasks(tasks: TaskType[]) {
    const [baseList, setBaseList] = useState<TaskType[]>(tasks);
    const [filteredList, setFilteredList] = useState<TaskType[]>([]);
    const [filterValue, setFilterValue] = useState<FilterType>("all");

    useEffect(() => {
        if (filterValue === "completed") {
            setFilteredList(baseList.filter(t => t.completed));
            return;
        }
        if (filterValue === "incomplete") {
            setFilteredList(baseList.filter(t => !t.completed));
            return;
        }
        setFilteredList(baseList);
    }, [filterValue, baseList]);

    function setFilter(f: FilterType) {
        setFilterValue(f);
    }

    function changeChecked(task: TaskType) {
        task.completed = !task.completed;
        setBaseList(l => l.map(t => t.id === task.id ? { ...task } : t));
    }

    function removeTask(id: string) {
        setBaseList(l => l.filter(t => t.id !== id));
    }

    return {
        filter: filterValue,
        list: filteredList,
        changeChecked,
        setFilter,
        removeTask
    }
}