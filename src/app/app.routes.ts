import { Routes } from '@angular/router';
import { Home } from './home/home';
import { TaskList } from './task-list/task-list';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'tasks', component: TaskList },
];