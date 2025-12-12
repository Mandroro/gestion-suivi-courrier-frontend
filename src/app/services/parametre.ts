import { environement } from './../environements/environement';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Parametre {

  private apiUrl = environement.apiUrl + '/comptes';

  constructor(private http: HttpClient) {}

  // ------------------------------
  // ✔ Afficher les informations par rapport à un matricule
  // ------------------------------
  getByMatricule(matricule: string) {
    return this.http.get<any>(`${this.apiUrl}/${matricule}`);
  }

  // ------------------------------
  // ✔ Modifier les informations par rapport à un matricule
  // ------------------------------
  updateInfo(matricule: string, data: any) {
    return this.http.put<any>(`${this.apiUrl}/${matricule}`, data);
  }

  // ------------------------------
  // ✔ Modifier mot de passe par rapport à un matricule
  // ------------------------------
  updatePassword(matricule: string, newPassword: string) {
    return this.http.put<any>(`${this.apiUrl}/${matricule}`, {
      motdepasse: newPassword
    });
  }
}
