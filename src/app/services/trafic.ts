import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environement } from '../environements/environement';

@Injectable({
  providedIn: 'root'
})
export class TraficService {

  private apiUrl = environement.apiUrl + '/trafics'; 

  constructor(private http: HttpClient) {}

  // Ajouter un nouveau trafic
  addTrafic(trafic: any): Observable<any> {
    return this.http.post(this.apiUrl, trafic);
  }

  // Mettre à jour la date de déconnexion
  updateTrafic(traficId: number, datedeconnexion: string): Observable<any> {
    // on envoie juste la date de déconnexion à mettre à jour
    return this.http.put(`${this.apiUrl}/${traficId}`, { datedeconnexion });
  }
}
