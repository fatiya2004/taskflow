import { Component, computed, inject, signal } from '@angular/core';
import { TaskService } from '../task';
import { TaskCard } from '../task-card/task-card';

@Component({
  selector: 'app-task-list',
  imports: [TaskCard],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  // Slide 18: the component uses the service with inject()
  private taskService = inject(TaskService);

  // Slide 10: a value from the class displayed in the view
  title = signal('TaskFlow');
  tasks = this.taskService.tasks;
  // Slide 14: computed() recalculates when the tasks change
  count = computed(() => this.tasks().length);

  rename() {
    this.title.set('My tasks');
  }

  add() {
    this.taskService.add();
  }

  clear() {
    this.taskService.clear();
  }

  // Slide 15: the parent receives the event sent by the child
  onToggled(id: number) {
    this.taskService.toggle(id);
  }
}