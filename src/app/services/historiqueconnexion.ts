import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environement } from '../environements/environement';

@Injectable({
  providedIn: 'root',
})
export class HistoriqueconnexionService {

  private apiUrl = environement.apiUrl + '/trafics';

  constructor(private http: HttpClient) {}

  getHistoriquesTrafics() {
    return this.http.get<any>(this.apiUrl);
  }
}
