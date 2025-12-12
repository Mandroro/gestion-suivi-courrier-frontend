import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environement } from '../environements/environement';

@Injectable({
  providedIn: 'root',
})
export class HistoriqueService {

  private apiUrl = environement.apiUrl + '/traitements/archives';

  constructor(private http: HttpClient) {}

  getTraitements() {
    return this.http.get<any>(this.apiUrl);
  }
}
