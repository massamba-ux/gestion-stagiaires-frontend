import { Routes } from '@angular/router';
import { StagiaireListComponent } from './list/stagiaire-list.component';
import { StagiaireDetailComponent } from './detail/stagiaire-detail.component';
import { StagiaireAddComponent } from './add/stagiaire-add.component';

export const STAGIAIRES_ROUTES: Routes = [
  { path: '', component: StagiaireListComponent },
  { path: 'add', component: StagiaireAddComponent },
    { path: 'edit/:id', component: StagiaireAddComponent }, 
  { path: ':id', component: StagiaireDetailComponent },
];
