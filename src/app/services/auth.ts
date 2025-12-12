import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environement } from '../environements/environement';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = environement.apiUrl + '/comptes/login'; 

  constructor(private http: HttpClient) {}

  login(matricule: string, motdepasse: string): Observable<any> {
    return this.http.post(this.apiUrl, { matricule, motdepasse });
  }
}
