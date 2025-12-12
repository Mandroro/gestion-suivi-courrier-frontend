import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environement } from '../environements/environement';

@Injectable({
  providedIn: 'root',
})
export class CourrierService {
  private apiUrl = environement.apiUrl + '/courriers';

  constructor(private http: HttpClient) {}

  // GET : liste
  getCourriers() {
    return this.http.get<any>(this.apiUrl);
  }

  // POST : ajout
  createCourrier(data: any) {
    return this.http.post<any>(this.apiUrl, data);
  }

  //DELETE : suppression
  deleteCourrier(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  //PUT : modification etat archive
  archiverCourrier(id: number) {
    return this.http.put(`${this.apiUrl}/archive/${id}`, {});
  }

  //PUT : modification etat courrier
  modifierCourrier(id: number) {
    return this.http.put(`${this.apiUrl}/${id}`, {});
  }
}
