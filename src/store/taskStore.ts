// store/taskStore.ts
import { create } from 'zustand';
import { Task, FilterType } from '../types';
import { loadLocalTasks, saveTasks, updateLocalTask } from '../database';
import { fetchTasks, updateTask } from '../services/api';

interface TaskStore {
  tasks: Task[];
  filteredTasks: Task[];
  filter: FilterType;
  loading: boolean;
  error: string | null;
  loadTasks: () => Promise<void>;
  toggleTask: (id: number) => Promise<void>;
  setFilter: (filter: FilterType) => void;
  syncTasks: () => Promise<void>;
}

const filterTasks = (tasks: Task[], filter: FilterType): Task[] => {
  if (filter === 'pending') {
    return tasks.filter(task => !task.completed);
  }
  if (filter === 'completed') {
    return tasks.filter(task => task.completed);
  }
  return tasks;
};

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  filteredTasks: [],
  filter: 'all',
  loading: false,
  error: null,

  loadTasks: async () => {
    set({ loading: true, error: null });
    try {
      const localTasks = await loadLocalTasks();
      const currentFilter = get().filter;
      if (localTasks.length > 0) {
        set({ tasks: localTasks, filteredTasks: filterTasks(localTasks, currentFilter) });
      }

      try {
        const remoteTasks = await fetchTasks();
        await saveTasks(remoteTasks);
        set({ tasks: remoteTasks, filteredTasks: filterTasks(remoteTasks, currentFilter) });
      } catch (syncError) {
        if (localTasks.length === 0) {
          set({ error: 'No se pudieron cargar las tareas desde la API' });
        }
      }
    } catch (error) {
      set({ error: 'Failed to load tasks' });
    } finally {
      set({ loading: false });
    }
  },

  toggleTask: async (id: number) => {
    const { tasks, filter } = get();
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const updatedTask = { ...task, completed: !task.completed };
    const updatedTasks = tasks.map(t => (t.id === id ? updatedTask : t));
    set({ tasks: updatedTasks, filteredTasks: filterTasks(updatedTasks, filter) });

    try {
      await updateTask(id, updatedTask.completed);
      await updateLocalTask(id, { completed: updatedTask.completed });
    } catch (error) {
      set({ tasks, filteredTasks: filterTasks(tasks, filter) });
      set({ error: 'Failed to update task' });
    }
  },

  setFilter: (filter: FilterType) => {
    const { tasks } = get();
    set({ filter, filteredTasks: filterTasks(tasks, filter) });
  },

  syncTasks: async () => {
    try {
      const remoteTasks = await fetchTasks();
      await saveTasks(remoteTasks);
      const currentFilter = get().filter;
      set({ tasks: remoteTasks, filteredTasks: filterTasks(remoteTasks, currentFilter) });
    } catch (error) {
      set({ error: 'Failed to sync tasks' });
    }
  },
}));