import {Routes} from '@angular/router';

export const theology_routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./theology')
      .then(m => m.Theology),
    title: 'Theology',
  },
  {
    path: 'covenant',
    loadChildren: () => import('./covenant/covenant-routes')
      .then(m => m.covenant_routes),
    title: 'Covenant',
  },
  {
    path: 'dispensation',
    loadChildren: () => import('./dispensation/dispensation-routes')
      .then(m => m.dispensation_routes),
    title: 'Dispensation',
  },
  {
    path: 'historical',
    loadChildren: () => import('./historical/historical-routes')
      .then(m => m.historical_routes),
    title: 'Historical',
  },
  {
    path: 'reformed',
    loadChildren: () => import('./reformed/reformed-routes')
      .then(m => m.reformed_routes),
    title: 'Reformed',
  },
  {
    path: 'systematic',
    loadChildren: () => import('./systematic/systematic-routes')
      .then(m => m.systematic_routes),
    title: 'Systematic',
  },
  {
    path: 'ecclesiology',
    loadChildren: () => import('./ecclesiology/ecclesiology-routes')
      .then(m => m.ecclesiology_routes),
    title: 'Ecclesiology',
  },
  {
    path: 'eschatology',
    loadChildren: () => import('./eschatology/eschatology-routes')
      .then(m => m.eschatology_routes),
    title: 'Eschatology',
  },
  {
    path: 'israelology',
    loadChildren: () => import('./israelology/israelology-routes')
      .then(m => m.israelology_routes),
    title: 'Israelology',
  }
]
