import { Routes } from '@angular/router';

import { AccountHome } from './pages/account-home/account-home';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: AccountHome,
    title: 'Identity Overview',
  },
  {
    path: '**',
    component: NotFound,
    title: 'Page Not Found',
  },
];
