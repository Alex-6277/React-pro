import { useCallback, useEffect, useMemo, useState } from 'react';
import type { TaskType } from '5-entities/task';
import { useGetTasksQuery } from '5-entities/task';
import type { FilterType } from '6-shared/ui/filterButton';

export function useTasks() {
    const [baseList, setBaseList] = useState<TaskType[]>([]);
    const [filterValue, setFilterValue] = useState<FilterType>('all');
    const { data = [], isLoading, error } = useGetTasksQuery();

    useEffect(() => {
        if (!data.length) return;
        setBaseList(data);
    }, [data]);

    const filteredList = useMemo(
        () =>
            filterValue === 'all'
                ? baseList
                : baseList.filter((t) => (filterValue === 'completed' ? t.completed : !t.completed)),
        [filterValue, baseList],
    );

    function setFilter(f: FilterType) {
        setFilterValue(f);
    }

    function changeChecked(task: TaskType) {
        setBaseList((l) => l.map((t) => (t.id === task.id ? { ...task, completed: !t.completed } : t)));
    }

    const removeTask = useCallback((id: string) => {
        setBaseList((l) => l.filter((t) => t.id !== id));
    }, []);

    return {
        filter: filterValue,
        list: filteredList,
        isLoading,
        error,
        changeChecked,
        setFilter,
        removeTask,
    };
}
