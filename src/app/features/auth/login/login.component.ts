import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  styleUrls: ['./login.scss'],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.form.valid) {
      // On force TypeScript à voir des string non null
      const email = this.form.value.email!;
      const password = this.form.value.password!;

      this.authService.loginRequest(email, password).subscribe({
        next: (user) => {
          this.authService.login(user);
          alert('Connexion réussie !');
          this.router.navigate(['/dashboard']); // Dashboard
        },
        error: (err) => {
          console.error(err);
          alert('Email ou mot de passe incorrect');
        }
      });
    }
  }
}