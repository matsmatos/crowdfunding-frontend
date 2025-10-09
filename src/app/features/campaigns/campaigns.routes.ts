import { Routes } from '@angular/router';

export const CAMPAIGNS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./campaigns-list/campaigns-list.component').then(m => m.CampaignsListComponent)
  }
];
