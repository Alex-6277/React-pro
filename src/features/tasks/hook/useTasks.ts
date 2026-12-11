import { useCallback, useMemo, useState } from 'react'
import type { TaskType } from 'entities/task';
import type { FilterType } from 'shared/ui/filterButton'

export function useTasks(tasks: TaskType[]) {
    const [baseList, setBaseList] = useState<TaskType[]>(tasks);
    const [filterValue, setFilterValue] = useState<FilterType>("all");

    const filteredList = useMemo(() =>
            filterValue === "all"
                ? baseList
                : baseList.filter(t => filterValue === "completed" ? t.completed : !t.completed)
        , [filterValue, baseList])

    function setFilter(f: FilterType) {
        setFilterValue(f);
    }

    function changeChecked(task: TaskType) {
        setBaseList(l =>
            l.map(t => t.id === task.id ? { ...task, completed: !t.completed } : t)
        );
    }

    const removeTask = useCallback((id: string) => {
        setBaseList(l => l.filter(t => t.id !== id));
    }, [])

    return {
        filter: filterValue,
        list: filteredList,
        changeChecked,
        setFilter,
        removeTask
    }
}