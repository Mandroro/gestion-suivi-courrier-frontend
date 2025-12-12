import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environement } from '../environements/environement';

@Injectable({
  providedIn: 'root'
})
export class CourrierDestinataireService {

  private apiUrl = environement.apiUrl + '/courriers/destinataire';

  constructor(private http: HttpClient) {}

  // GET : liste avec paramètre typeDestinataire
  getCourriersDestinataire(typeDestinataire: string) {
    const params = new HttpParams().set('typeDestinataire', typeDestinataire);
    return this.http.get<any>(this.apiUrl, { params });
  }

}
