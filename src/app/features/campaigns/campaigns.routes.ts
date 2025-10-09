import { Routes } from '@angular/router';

export const CAMPAIGNS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./campaigns-list/campaigns-list.component').then(m => m.CampaignsListComponent)
  },
  {
    path: 'create',
    loadComponent: () => import('./campaign-create/campaign-create.component').then(m => m.CampaignCreateComponent)
  }
];
