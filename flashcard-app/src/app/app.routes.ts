import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: ':topic',
    loadComponent: () => import('./pages/topic/topic.component').then((m) => m.TopicComponent),
  },
];
