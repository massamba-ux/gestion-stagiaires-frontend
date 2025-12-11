import { Routes } from '@angular/router';
import { EvaluationListComponent } from './list/evaluation-list.component';
import { EvaluationAddComponent } from './add/evaluation-add.component';
import { EvaluationDetailComponent } from './detail/evaluation-detail.component';

export const EVALUATIONS_ROUTES: Routes = [
  { path: '', component: EvaluationListComponent },
  { path: 'add', component: EvaluationAddComponent },
  { path: 'edit/:id', component: EvaluationAddComponent },
  { path: ':id', component: EvaluationDetailComponent },
];
