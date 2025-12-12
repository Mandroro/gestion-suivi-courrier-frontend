import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environement } from '../environements/environement';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {

  private apiUrl = environement.apiUrl + '/courriers/statistiques';

  constructor(private http: HttpClient) {}

  getDashboards() {
    return this.http.get<any>(this.apiUrl);
  }
}
