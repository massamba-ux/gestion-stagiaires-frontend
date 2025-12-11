import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Permanent } from '../models/permanent.model';

@Injectable({ providedIn: 'root' })
export class PermanentService {
  private apiUrl = 'http://localhost:4000/api/permanents';


  

  constructor(private http: HttpClient) {}

  getAll(): Observable<Permanent[]> { return this.http.get<Permanent[]>(this.apiUrl); }
  getById(id: number): Observable<Permanent> { return this.http.get<Permanent>(`${this.apiUrl}/${id}`); }
  create(data: Permanent): Observable<Permanent> { return this.http.post<Permanent>(this.apiUrl, data); }
  update(id: number, data: Permanent): Observable<Permanent> { return this.http.put<Permanent>(`${this.apiUrl}/${id}`, data); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}
