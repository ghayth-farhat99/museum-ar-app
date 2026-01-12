import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'gallery',
    loadComponent: () => import('./components/gallery/gallery.component').then(m => m.GalleryComponent)
  },
  {
    path: 'ar',
    loadComponent: () => import('./components/ar-viewer/ar-viewer.component').then(m => m.ArViewerComponent)
  },
  {
    path: 'ar/:artworkId',
    loadComponent: () => import('./components/ar-viewer/ar-viewer.component').then(m => m.ArViewerComponent)
  },
  {
    path: 'admin',
    loadComponent: () => import('./components/admin/admin.component').then(m => m.AdminComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
