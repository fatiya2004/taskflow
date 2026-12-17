import { Component } from '@angular/core';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  tasks: Task[] = [
    { id: 1, title: 'Read the Angular course', completed: false, priority: 'high' },
    { id: 2, title: 'Install the CLI', completed: true, priority: 'medium' },
    { id: 3, title: 'Create TaskFlow', completed: true, priority: 'low' },
  ];
}