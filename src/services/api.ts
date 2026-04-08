// services/api.ts
import axios from 'axios';
import { Task } from '../types';

const API_BASE_URL = 'https://dummyjson.com';

export const fetchTasks = async (): Promise<Task[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/todos`, {
      params: {
        limit: 150,
      },
    });
    return response.data.todos;
  } catch (error) {
    throw new Error('Failed to fetch tasks');
  }
};

export const updateTask = async (id: number, completed: boolean): Promise<Task> => {
  try {
    const response = await axios.put(`${API_BASE_URL}/todos/${id}`, { completed });
    return response.data;
  } catch (error) {
    throw new Error('Failed to update task');
  }
};