import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contrat } from '../models/contrat.model';

@Injectable({ providedIn: 'root' })
export class ContratService {
  private apiUrl = 'http://localhost:4000/api/contrats';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Contrat[]> { return this.http.get<Contrat[]>(this.apiUrl); }
  getById(id: number): Observable<Contrat> { return this.http.get<Contrat>(`${this.apiUrl}/${id}`); }
  create(data: Partial<Contrat>): Observable<Contrat> {
  return this.http.post<Contrat>(this.apiUrl, data);
}

update(id: number, data: Partial<Contrat>): Observable<Contrat> {
  return this.http.put<Contrat>(`${this.apiUrl}/${id}`, data);
}

  delete(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}
