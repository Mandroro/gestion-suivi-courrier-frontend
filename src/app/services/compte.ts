import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environement } from '../environements/environement';

@Injectable({
  providedIn: 'root'
})
export class Compte {

  private api = environement.apiUrl + '/comptes';

  constructor(private http: HttpClient) {}

  // 🔹 Récupérer tous les comptes
  getComptes(): Observable<any[]> {
    return this.http.get<any[]>(this.api);
  }

  // 🔹 Enregistrer un compte
  createCompte(data: any): Observable<any> {
    return this.http.post<any>(this.api, data);
  }

  // 🔹 Mettre à jour un compte existant
  updateCompte(matricule: number | string, data: any): Observable<any> {
    return this.http.put<any>(`${this.api}/${matricule}`, data);
  }
}
