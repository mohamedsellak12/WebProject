import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EvenementService {

  private apiUrl = 'http://localhost:8000/api';

  constructor(private http:HttpClient) { }


  getAllEvenement(categorie_id: string = '', search: string = '',date_range:string=''): Observable<any> {
  const params: any = {};

  if (categorie_id) {
    params.categorie_id = categorie_id;
  }

  if (search) {
    params.search = search;
  }
  if(date_range){
    params.date_range=date_range
  }

  return this.http.get(`${this.apiUrl}/allevenements`, { params });
}

  addEvenement(data:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/evenement`,data)
  }
  updateEvenement(id:any,data:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/evenement/${id}`,data)
  }
  getEvenementById(id:string):Observable<any>{
    return this.http.get(`${this.apiUrl}/evenement/${id}`)
  }
   getEvenementByIdOrga(id:string):Observable<any>{
    return this.http.get(`${this.apiUrl}/evenement/${id}/organisateur`)
  }
  getEvenemenetsByOrganisateur():Observable<any>{
    return this.http.get(`${this.apiUrl}/evenements`)
  }
  deleteEvenement(id:string):Observable<any>{
    return this.http.delete(`${this.apiUrl}/evenement/${id}`)
  }
  getEvenementsNoValide():Observable<any>{
    return this.http.get(`${this.apiUrl}/evenementnovalid`)
  }
  refuserEvenement(id:string):Observable<any>{
    return this.http.put(`${this.apiUrl}/evenement/${id}/refuser`,{})
  }
  validerEvenement(id:string):Observable<any>{
    return this.http.put(`${this.apiUrl}/evenement/${id}/valider`,{})
  }
  nombreEvenementEnAttent():Observable<any>{
    return this.http.get(`${this.apiUrl}/evenements/en-attente/count`)
  }
  nombreEvenementValid():Observable<any>{
    return this.http.get(`${this.apiUrl}/evenements/valide/count`)
  }
  nombreEvenementDisponible():Observable<any>{
    return this.http.get(`${this.apiUrl}/evenements/Disponible/count`)
  }
  getEvenementsRecents():Observable<any>{
    return this.http.get(`${this.apiUrl}/evenements/Recents`)
  }
  getNumberOfAllEvents():Observable<any>{
    return this.http.get(`${this.apiUrl}/evenements/count`)
  }
  toggleFavori(id:string):Observable<any>{
    return this.http.post(`${this.apiUrl}/evenements/${id}/favori`,{})
  }
  getClientFavori():Observable<any>{
    return this.http.get<any[]>(`${this.apiUrl}/favoris-events`)
  }
}
