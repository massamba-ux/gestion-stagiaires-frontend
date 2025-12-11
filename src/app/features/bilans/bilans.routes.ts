import { Routes } from '@angular/router';
import { BilanListComponent } from './list/bilan-list.component';
import { BilanDetailComponent } from './detail/bilan-detail.component';

export const BILANS_ROUTES: Routes = [
  { path: '', component: BilanListComponent },
  { path: ':id', component: BilanDetailComponent },
];
