import { Component, computed, signal } from '@angular/core';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  tasks = signal<Task[]>([
    { id: 1, title: 'Read the Angular course', completed: false, priority: 'high' },
    { id: 2, title: 'Install the CLI', completed: true, priority: 'medium' },
    { id: 3, title: 'Create TaskFlow', completed: true, priority: 'low' },
  ]);

  count = computed(() => this.tasks().length);
  private nextId = 4;

  add() {
    const task: Task = {
      id: this.nextId,
      title: `New task ${this.nextId}`,
      completed: false,
      priority: 'medium',
    };
    this.nextId++;
    this.tasks.update((items) => [...items, task]);
  }

  clear() {
    this.tasks.set([]);
  }
}