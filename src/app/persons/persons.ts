import { Component, signal } from '@angular/core';
import { Person } from '../person.model';
import { PersonCard } from '../person/person';

@Component({
  selector: 'app-persons',
  imports: [PersonCard],
  templateUrl: './persons.html',
})
export class Persons {
  persons = signal<Person[]>([
    { name: 'Fatima Zahra', email: 'fatima@mail.com', age: 22 },
    { name: 'Nada', email: 'nada@mail.com', age: 22 },
    { name: 'Amine', email: 'amine@mail.com', age: 23 },
  ]);
}
