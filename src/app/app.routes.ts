import { Routes } from '@angular/router';
import { Home } from './home/home';
import { TaskList } from './task-list/task-list';
import { Persons } from './persons/persons';
import { Catalog } from './catalog/catalog';
import { Cart } from './cart/cart';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'tasks', component: TaskList },
  { path: 'persons', component: Persons },
  { path: 'catalog', component: Catalog },
  { path: 'cart', component: Cart },
];

