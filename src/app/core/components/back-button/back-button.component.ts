import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-back-button',
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  template: `
    <button mat-button color="primary" (click)="goBack()">
      <mat-icon>arrow_back </mat-icon> Retour
    </button>
  `,
  styles: [`
    button { margin-bottom: 12px; }
  `]
})
export class BackButtonComponent {
  constructor(private location: Location) {}

  goBack() {
    this.location.back(); // <-- Retour à la page précédente
  }
}
