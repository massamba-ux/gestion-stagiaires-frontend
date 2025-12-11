import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="header">
      <h1>Gestion Stagiaires</h1>
      <nav>
        <a routerLink="/dashboard">Dashboard</a>
        <a routerLink="/stagiaires">Stagiaires</a>
        <a routerLink="/permanents">Permanents</a>
        <a routerLink="/contrats">Contrats</a>
        <a routerLink="/affectations">Affectations</a>
        <a routerLink="/evaluations">Évaluations</a>
        <a routerLink="/bilans">Bilans</a>

        <span class="spacer"></span>

        <!-- Si l'utilisateur n'est pas connecté -->
        <button *ngIf="!authService.isLoggedIn()" (click)="goLogin()">Se connecter</button>

        <!-- Si l'utilisateur est connecté -->
        <span *ngIf="authService.isLoggedIn()">
          Bonjour {{ authService.currentUser?.nom }}
          <button (click)="logout()">Se déconnecter</button>
        </span>
      </nav>
    </header>
  `,
  styles: [`
    .header { display: flex; flex-direction: column; gap: 10px; padding: 10px; background: #f5f5f5; }
    nav { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .spacer { flex: 1; }
    button { cursor: pointer; }
  `]
})
export class AppHeaderComponent {
  constructor(public authService: AuthService, private router: Router) {}

  goLogin() {
    this.router.navigate(['/auth/login']);
  }

  logout() {
    this.authService.logout();
  }
}
