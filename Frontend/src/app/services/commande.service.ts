import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommandeService {
    private apiUrl = 'http://localhost:8000/api';

    constructor(private http:HttpClient) { }

    resrver(data:any):Observable<any>{
      return this.http.post(`${this.apiUrl}/reserver`,data)
    }
    annulerReservation(id:any):Observable<any>{
      return this.http.post(`${this.apiUrl}/annuler-reservation/${id}`,{})
    }
    getReservationsByClient():Observable<any>{
      return this.http.get(`${this.apiUrl}/mesReservations`)
    }
     getReservationsRecentByClient():Observable<any>{
      return this.http.get<any[]>(`${this.apiUrl}/mesReservationsRecent`)
     }
     getValidatedCommandsCount():Observable<any>{
      return this.http.get(`${this.apiUrl}/getValidatedCommandsCount`)
     }
    getResevationById(id:string):Observable<any>{
      return this.http.get(`${this.apiUrl}/reservation/${id}`)
    }
    creeStripeSession(data:any):Observable<any>{
      return this.http.post(`${this.apiUrl}/paiement/stripe`,data)
    }


}
