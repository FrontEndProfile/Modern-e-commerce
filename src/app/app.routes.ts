import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'products'
  },
  {
    path: '',
    loadComponent : () => import('./layouts/header/header').then(m => m. Header)
  },
  {
    path: 'products',
    loadComponent: () => import('./pages/products-grid/products-grid').then(m => m. ProductsGrid)
  }
];
