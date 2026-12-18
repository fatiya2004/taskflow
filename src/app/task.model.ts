// Slide 13: model of a task
export interface Task {
  id: number;
  title: string;
  completed: boolean;
  // Literal union: only these three values are allowed
  priority: 'low' | 'medium' | 'high';
  dueDate?: string; // optional property
}