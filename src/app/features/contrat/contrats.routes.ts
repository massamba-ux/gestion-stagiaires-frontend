import { Routes } from '@angular/router';
import { ContratListComponent } from './list/contrat-list.component';
import { ContratAddComponent } from './add/contrat-add.component';
import { ContratDetailComponent } from './detail/contrat-detail.component';

export const CONTRATS_ROUTES: Routes = [
  { path: '', component: ContratListComponent },
  { path: 'add', component: ContratAddComponent },
  { path: 'edit/:id', component: ContratAddComponent },
  { path: ':id', component: ContratDetailComponent },
];
