import {Routes} from '@angular/router';

export const systematic_routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./systematic')
      .then(m => m.Systematic),
    title: 'Systematic',
  }
]
