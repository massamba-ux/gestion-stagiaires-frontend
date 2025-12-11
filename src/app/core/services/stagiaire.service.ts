import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Stagiaire } from '../models/stagiaire.model';

@Injectable({
  providedIn: 'root'
})
export class StagiaireService {
  private apiUrl = 'http://localhost:4000/api/stagiaires'; // backend

  constructor(private http: HttpClient) {}

  getAll(): Observable<Stagiaire[]> {
    return this.http.get<Stagiaire[]>(this.apiUrl);
  }

  getById(id: number): Observable<Stagiaire> {
    return this.http.get<Stagiaire>(`${this.apiUrl}/${id}`);
  }

 create(stagiaire: Stagiaire) {
  return this.http.post(this.apiUrl, stagiaire); 
}


  update(id: number, stagiaire: Stagiaire): Observable<Stagiaire> {
    return this.http.put<Stagiaire>(`${this.apiUrl}/${id}`, stagiaire);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
