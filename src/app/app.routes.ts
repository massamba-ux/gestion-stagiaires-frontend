import { Routes , RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';

// Composants
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

// Sous-routes
import { STAGIAIRES_ROUTES } from './features/stagiaires/stagiaires.routes';
import { PERMANENTS_ROUTES } from './features/permanents/permanents.routes';
import { CONTRATS_ROUTES } from './features/contrat/contrats.routes';
import { AFFECTATIONS_ROUTES } from './features/affectations/affectations.routes';
import { EVALUATIONS_ROUTES } from './features/evaluations/evaluations.routes';
import { BILANS_ROUTES } from './features/bilans/bilans.routes';

// Guard
import { authRoleGuard } from './core/guards/auth-role.guard';
//
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout';


export const routes: Routes = [
   // --- AUTH ---
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
  { path: 'auth/login', component: LoginComponent },
  { path: 'auth/register', component: RegisterComponent },

  // --- ADMIN LAYOUT ---
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [authRoleGuard], // facultatif, si tout doit être protégé
    children: [
      { path: 'dashboard', component: DashboardComponent },

      // Modules
      { path: 'stagiaires', children: STAGIAIRES_ROUTES },
      { path: 'permanents', children: PERMANENTS_ROUTES },
      { path: 'contrats', children: CONTRATS_ROUTES },
      { path: 'affectations', children: AFFECTATIONS_ROUTES },
      { path: 'evaluations', children: EVALUATIONS_ROUTES },
      { path: 'bilans', children: BILANS_ROUTES }
    ]
  },
   // Redirection par défaut
  { path: '', redirectTo: 'stagiaires', pathMatch: 'full' },

  // --- 404 ---
  { path: '**', redirectTo: 'auth/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}