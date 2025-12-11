import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Affectation } from '../models/affectation.model';

@Injectable({ providedIn: 'root' })
export class AffectationService {
  private apiUrl = 'http://localhost:4000/api/affectations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Affectation[]> { return this.http.get<Affectation[]>(this.apiUrl); }
  getById(id: number): Observable<Affectation> { return this.http.get<Affectation>(`${this.apiUrl}/${id}`); }
  create(data: Affectation): Observable<Affectation> { return this.http.post<Affectation>(this.apiUrl, data); }
  update(id: number, data: Affectation): Observable<Affectation> { return this.http.put<Affectation>(`${this.apiUrl}/${id}`, data); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}
