import { Routes } from '@angular/router';
import { PermanentListComponent } from './list/permanent-list.component';
import { PermanentAddComponent } from './add/permanent-add.component';
import { PermanentDetailComponent } from './detail/permanent-detail.component';

export const PERMANENTS_ROUTES: Routes = [
  { path: '', component: PermanentListComponent },
  { path: 'add', component: PermanentAddComponent },
  { path: 'edit/:id', component: PermanentAddComponent },
  { path: ':id', component: PermanentDetailComponent },
];
