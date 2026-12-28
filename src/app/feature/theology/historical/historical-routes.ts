import {Routes} from '@angular/router';

export const historical_routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./historical')
      .then(m => m.Historical),
    title: 'Historical'
  }
]
