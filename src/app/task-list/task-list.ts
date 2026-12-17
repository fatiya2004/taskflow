import { Component, computed, signal } from '@angular/core';
import { Task } from '../task.model';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-task-list',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  tasks = signal<Task[]>([
    { id: 1, title: 'Read the Angular course', completed: false, priority: 'high', dueDate: '2026-12-20' },
    { id: 2, title: 'Install the CLI', completed: true, priority: 'medium', dueDate: '2026-12-18' },
    { id: 3, title: 'Create TaskFlow', completed: true, priority: 'low', dueDate: '2026-12-19' },
  ]);

  count = computed(() => this.tasks().length);
  private nextId = 4;

  add() {
    const task: Task = {
      id: this.nextId,
      title: `New task ${this.nextId}`,
      completed: false,
      priority: 'medium',
      dueDate: new Date().toISOString(),
    };
    this.nextId++;
    this.tasks.update((items) => [...items, task]);
  }

  clear() {
    this.tasks.set([]);
  }
}