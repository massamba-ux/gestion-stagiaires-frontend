// src/app/features/auth/register/register.component.ts
import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, UserRegister } from '../../../core/services/auth.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-register',
  standalone: true,
  styleUrls: ['./register.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  form = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    role: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {}

  onSubmit() {
    if (this.form.valid) {
      const data: UserRegister = {
        nom: this.form.value.nom || '',
        prenom: this.form.value.prenom || '',
        email: this.form.value.email || '',
        password: this.form.value.password || '',
        role: this.form.value.role || ''
      };

      this.authService.register(data).subscribe({
        next: () => {
          alert('Inscription réussie !');
          this.router.navigate(['/auth/login']);
        },
        error: (err) => {
          console.error(err);
          alert('Erreur lors de l\'inscription');
        }
      });
    }
  }
}
