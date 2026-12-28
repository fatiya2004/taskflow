import { Component, output } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
})
export class Modal {
  // The child tells the parent that the user wants to close the modal
  closed = output<void>();
}
