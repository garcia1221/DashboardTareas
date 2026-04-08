// types/index.ts
export interface Task {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export type FilterType = 'all' | 'pending' | 'completed';