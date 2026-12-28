import {Routes} from '@angular/router';

export const key_versions_routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./key-versions')
      .then(m => m.KeyVersions),
    title: 'Key Versions'
  },
  {
    path: 'septuagint',
    loadComponent: () => import('./septuagint/septuagint')
      .then(m => m.Septuagint),
    title: 'Septuagint'
  },
  {
    path: 'latin-vulgate',
    loadComponent: () => import('./latin-vulgate/latin-vulgate')
      .then(m => m.LatinVulgate),
    title: 'Latin Vulgate'
  },
  {
    path: 'masoretic-text',
    loadComponent: () => import('./masoretic-text/masoretic-text')
      .then(m => m.MasoreticText),
    title: 'Masoretic Text'
  },
  {
    path: 'textus-receptus',
    loadComponent: () => import('./textus-receptus/textus-receptus')
      .then(m => m.TextusReceptus),
    title: 'Textus Receptus'
  }
]
