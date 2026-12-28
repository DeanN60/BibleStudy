import {Routes} from '@angular/router';

export const covenant_routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./covenant').then(m => m.Covenant),
    title: 'Covenant',
  }
]
