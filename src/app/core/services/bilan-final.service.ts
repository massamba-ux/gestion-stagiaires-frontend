import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BilanFinal } from '../models/bilan-final.model';

@Injectable({ providedIn: 'root' })
export class BilanFinalService {
  private apiUrl = 'http://localhost:4000/api/bilans';

  constructor(private http: HttpClient) {}

  getAll(): Observable<BilanFinal[]> { return this.http.get<BilanFinal[]>(this.apiUrl); }
  getById(id: number): Observable<BilanFinal> { return this.http.get<BilanFinal>(`${this.apiUrl}/${id}`); }
  generate(stagiaireId: number): Observable<BilanFinal> { 
    return this.http.post<BilanFinal>(`${this.apiUrl}/generate`, { stagiaireId });
  }
  validate(id: number, role: 'chefService' | 'chefDepartement'|'admin'): Observable<BilanFinal> {
    return this.http.put<BilanFinal>(`${this.apiUrl}/validate/${id}`, { role });
  }
}
