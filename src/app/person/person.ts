import { Component, input } from '@angular/core';
import { Person } from '../person.model';

@Component({
  selector: 'app-person',
  templateUrl: './person.html',
  styleUrl: './person.scss',
})
export class PersonCard {
  // Property binding: the parent sends one person with [person]="p"
  person = input.required<Person>();
}
