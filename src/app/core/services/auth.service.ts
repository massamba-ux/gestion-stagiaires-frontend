import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface User {
  id: number;
  nom: string;
  email: string;
  role: string;
  token: string;
}

export interface UserRegister {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private tokenKey = 'token';
  private apiUrl = 'http://localhost:4000/api/auth'; // endpoint backend

  constructor(private router: Router, private http: HttpClient) {}

  // Sauvegarde du token
  saveToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  // Récupération du token
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/auth/login']);
  }

  // Décodage du JWT
  getDecodedToken(): any {
    const token = this.getToken();
    if (!token) return null;

    try {
      const payload = token.split('.')[1];
      const padded = payload.padEnd(payload.length + (4 - payload.length % 4) % 4, '=');
      return JSON.parse(atob(padded));
    } catch {
      return null;
    }
  }

  get currentUser() {
    return this.getDecodedToken();
  }

  getRole(): string | null {
    return this.getDecodedToken()?.role ?? null;
  }

  // 🔥 Appel login vers le backend
  loginRequest(email: string, password: string): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/login`, { email, password });
  }

  // 🔥 Appel register vers le backend
  register(data: UserRegister): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  // Après un login réussi
  login(user: User) {
    this.saveToken(user.token);
  } 

  getUserRole(): string | null {
    const decoded = this.getDecodedToken();
    return decoded ? decoded.role : null;
  }
}
