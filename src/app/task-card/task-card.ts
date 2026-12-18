import { Component, input, output } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-card',
  imports: [DatePipe, UpperCasePipe], // Slide 12: pipes are imported here
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss',
})
export class TaskCard {
  // Slide 15: data goes down with input(), events go up with output()
  task = input.required<Task>();
  toggled = output<number>();

  onToggle() {
    this.toggled.emit(this.task().id);
  }
}