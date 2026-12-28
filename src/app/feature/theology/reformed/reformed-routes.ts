import {Routes} from '@angular/router';

export const reformed_routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./reformed')
      .then(m => m.Reformed),
    title: 'Reformed'
  }
]
