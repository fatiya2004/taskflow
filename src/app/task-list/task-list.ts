import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../task';
import { TaskCard } from '../task-card/task-card';
import { Modal } from '../modal/modal';

@Component({
  selector: 'app-task-list',
  imports: [TaskCard, FormsModule, Modal],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  private taskService = inject(TaskService);

  title = signal('TaskFlow');
  tasks = this.taskService.tasks;
  count = computed(() => this.tasks().length);

  // Slide 17: two-way binding, the input and the signal stay synchronized
  query = signal('');
  filtered = computed(() =>
    this.tasks().filter((t) => t.title.toLowerCase().includes(this.query().toLowerCase())),
  );

  // Modal (content projection): open or closed
  showModal = signal(false);

  rename() {
    this.title.set('My tasks');
  }

  add() {
    this.taskService.add();
  }

  clear() {
    this.taskService.clear();
  }

  onToggled(id: number) {
    this.taskService.toggle(id);
  }
}
