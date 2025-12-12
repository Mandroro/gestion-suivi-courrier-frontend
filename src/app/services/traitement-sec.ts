import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environement } from '../environements/environement';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TraitementService {

  private apiUrl = environement.apiUrl + '/courriers/non-archives';
  private apiUrlTraitement = environement.apiUrl + '/traitements';

  constructor(private http: HttpClient) {}

  //Ajouter un traitement
  addTraitement(traitement: any): Observable<any> {
    return this.http.post(this.apiUrlTraitement, traitement);
  }

  //Recuperer la liste des courriers non achivé
  getTraitements() {
    return this.http.get<any>(this.apiUrl);
  }
}
