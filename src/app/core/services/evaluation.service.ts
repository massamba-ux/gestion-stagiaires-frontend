import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Evaluation } from '../models/evaluation.model';

@Injectable({ providedIn: 'root' })
export class EvaluationService {
  private apiUrl = 'http://localhost:4000/api/evaluations';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Evaluation[]> { return this.http.get<Evaluation[]>(this.apiUrl); }
  getById(id: number): Observable<Evaluation> { return this.http.get<Evaluation>(`${this.apiUrl}/${id}`); }
 update(id: number, data: Partial<Evaluation>) {
  return this.http.put(`${this.apiUrl}/${id}`, data);
}

create(data: Partial<Evaluation>) {
  return this.http.post(this.apiUrl, data);
}

  delete(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }

  getByAffectation(affectationId: number): Observable<Evaluation[]> {
    return this.http.get<Evaluation[]>(`${this.apiUrl}?affectationId=${affectationId}`);
  }
}
