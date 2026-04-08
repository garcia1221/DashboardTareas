// database/index.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types';

const TASKS_STORAGE_KEY = '@DashboardTareas:tasks';

export const loadLocalTasks = async (): Promise<Task[]> => {
  const stored = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
  if (!stored) return [];

  try {
    return JSON.parse(stored) as Task[];
  } catch {
    return [];
  }
};

export const saveTasks = async (tasks: Task[]): Promise<void> => {
  await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
};

export const updateLocalTask = async (id: number, patch: Partial<Task>): Promise<void> => {
  const tasks = await loadLocalTasks();
  const updated = tasks.map(task =>
    task.id === id ? { ...task, ...patch } : task
  );
  await saveTasks(updated);
};

export const clearLocalTasks = async (): Promise<void> => {
  await AsyncStorage.removeItem(TASKS_STORAGE_KEY);
};