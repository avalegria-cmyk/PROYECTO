import { Routes } from '@angular/router';
import { adminGuard } from './core/guards/admin-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login', // Redirigir al login primero
    pathMatch: 'full',
  },
  {
    path: 'auth/login',
    loadComponent: () => import('./pages/auth/login/login.page').then(m => m.LoginPage)
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./pages/auth/register/register.page').then(m => m.RegisterPage)
  },
  {
    path: 'arriendos',
    loadComponent: () => import('./pages/arriendos/arriendos-list/arriendos-list.page').then(m => m.ArriendosListPage)
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  // Backward compatibility
  {
    path: 'login',
    redirectTo: 'auth/login',
  },
  {
    path: 'register',
    redirectTo: 'auth/register',
  },
  {
    path: 'arriendos-list',
    loadComponent: () => import('./pages/arriendos/arriendos-list/arriendos-list.page').then(m => m.ArriendosListPage)
  },
  {
    path: 'arriendos-detalle',
    loadComponent: () => import('./pages/arriendos/arriendos-detalle/arriendos-detalle.page').then(m => m.ArriendosDetallePage)
  },
  {
    path: 'ir-casa',
    loadComponent: () => import('./pages/ir-casa/ir-casa.page').then(m => m.IrCasaPage)
  },
  // RUTA PROTEGIDA - Solo Admin
  {
    path: 'admin/arriendos',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin/admin-arriendos/admin-arriendos.page').then(m => m.AdminArriendosPage)
  },
  {
    path: 'admin/resenas',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin/admin-resenas/admin-resenas.page').then(m => m.AdminResenasPage)
  },
];
