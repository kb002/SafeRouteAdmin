import { Routes } from '@angular/router';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { DashboardPage } from './dashboard/dashboard.page';
import { ReportsPage } from './reports/reports.page';
import { ZonesPage } from './zones/zones.page';
import { ContactsPage } from './contacts/contacts.page';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login.page').then((m) => m.LoginPage),
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'dashboard',
        component: DashboardPage,
      },
      {
        path: 'reports',
        component: ReportsPage,
      },
      {
        path: 'zones',
        component: ZonesPage,
      },
      {
        path: 'contacts',
        component: ContactsPage,
      },
    ],
  },
];
