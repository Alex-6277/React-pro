import { baseApi } from '6-shared/api';
import type { TaskType } from '../model/types';

export const tasksApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getTasks: build.query<TaskType[], void>({
            query: () => 'todos',
            transformResponse: (todos: TaskType[]) => todos,
            providesTags: ['Tasks'],
        }),
    }),
});

export const { useGetTasksQuery } = tasksApi;
