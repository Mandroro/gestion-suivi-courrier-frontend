import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environement } from '../environements/environement';

@Injectable({
  providedIn: 'root',
})
export class AccueilService {

  private apiUrl = environement.apiUrl + '/comptes/statistiques';

  constructor(private http: HttpClient) {}

  getDashboardComptes() {
    return this.http.get<any>(this.apiUrl);
  }
}
