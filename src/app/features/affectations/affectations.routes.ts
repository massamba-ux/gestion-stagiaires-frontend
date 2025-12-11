// src/app/modules/affectations/affectations.routes.ts

import { Routes } from '@angular/router';
import { AffectationListComponent } from './list/affectation-list.component';
import { AffectationAddComponent } from './add/affectation-add.component';
import { AffectationDetailComponent } from './detail/affectation-detail.component';
import { authRoleGuard } from '../../core/guards/auth-role.guard';

export const AFFECTATIONS_ROUTES: Routes = [
  { 
    path: '', 
    component: AffectationListComponent,
    canActivate: [authRoleGuard],
    data: { roles: ['admin'] }
  },
  { 
    path: 'add', 
    component: AffectationAddComponent,
    canActivate: [authRoleGuard],
    data: { roles: ['admin'] }
  },
  { 
    path: 'edit/:id', 
    component: AffectationAddComponent,
    canActivate: [authRoleGuard],
    data: { roles: ['admin'] }
  },
  { 
    path: ':id', 
    component: AffectationDetailComponent,
    canActivate: [authRoleGuard],
    data: { roles: ['admin', 'superviseur'] } // ou admin seul, selon ton envie
  },
];
