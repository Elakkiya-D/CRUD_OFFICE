import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from '../models/person.model';

@Injectable({
  providedIn: 'root'
})
export class PeopleService {

  // Backend base URL
  private apiUrl = 'https://localhost:7269/api/People';

  constructor(private http: HttpClient) {}

  // ------------------------
  // GET ALL PEOPLE
  // ------------------------
  getAll(): Observable<Person[]> {
    return this.http.get<Person[]>(this.apiUrl);
  }

  // ------------------------
  // GET PERSON BY ID
  // (ONLY use if backend supports GET /People/{id})
  // ------------------------
  getById(id: number): Observable<Person> {
    return this.http.get<Person>(`${this.apiUrl}/${id}`);
  }

  // ------------------------
  // ADD NEW PERSON (POST)
  // ------------------------
  add(person: Partial<Person>): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(
      this.apiUrl,
      person
    );
  }

  // ------------------------
  // UPDATE PERSON (PUT)
  // ------------------------
  update(id: number, person: Person): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(
      `${this.apiUrl}/${id}`,
      person
    );
  }

  // ------------------------
  // DELETE PERSON
  // ------------------------
  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(
      `${this.apiUrl}/${id}`
    );
  }
}
