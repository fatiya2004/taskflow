import { Injectable, signal } from '@angular/core';
import { Task } from './task.model';

// Slide 18: a service with providedIn 'root' gives one shared instance
@Injectable({ providedIn: 'root' })
export class TaskService {
  // Slide 14: the state is stored in a signal
  private state = signal<Task[]>([
    { id: 1, title: 'Read the Angular course', completed: false, priority: 'high', dueDate: '2026-12-20' },
    { id: 2, title: 'Install the CLI', completed: true, priority: 'medium', dueDate: '2026-12-18' },
    { id: 3, title: 'Create TaskFlow', completed: true, priority: 'low', dueDate: '2026-12-19' },
  ]);
  private nextId = 4;

  // Components can read the tasks but cannot change them directly
  readonly tasks = this.state.asReadonly();

  add() {
    const task: Task = {
      id: this.nextId,
      title: `New task ${this.nextId}`,
      completed: false,
      priority: 'medium',
      dueDate: new Date().toISOString(),
    };
    this.nextId++;
    // Create a new array (never push) so Angular sees the change
    this.state.update((items) => [...items, task]);
  }

  toggle(id: number) {
    this.state.update((items) =>
      items.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  }

  clear() {
    this.state.set([]);
  }
}