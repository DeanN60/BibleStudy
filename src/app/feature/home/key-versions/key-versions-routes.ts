import {Routes} from '@angular/router';

export const key_versions_routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./key-versions')
      .then(m => m.KeyVersions),
    title: 'Key Versions'
  },
  {
    path: 'textus-receptus',
    loadComponent: () => import('./textus-receptus/textus-receptus')
      .then(m => m.TextusReceptus),
    title: 'Textus Receptus'
  }
]
