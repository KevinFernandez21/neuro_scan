import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'scanner', pathMatch: 'full' },
  {
    path: 'scanner',
    loadComponent: () => import('./features/scanner/pages/scanner-page.component').then(m => m.ScannerPageComponent),
  },
  {
    path: 'history',
    loadComponent: () => import('./features/history/pages/history-page.component').then(m => m.HistoryPageComponent),
  },
  {
    path: 'academy',
    loadComponent: () => import('./features/academy/pages/academy-page.component').then(m => m.AcademyPageComponent),
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/pages/contact-page.component').then(m => m.ContactPageComponent),
  },
  {
    path: 'challenge',
    loadComponent: () => import('./features/challenge/pages/challenge-page.component').then(m => m.ChallengePageComponent),
  },
  { path: '**', redirectTo: 'scanner' },
];
