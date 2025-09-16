import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategorieService {
  private apiUrl = 'http://localhost:8000/api';


  constructor(private http:HttpClient) { }
  getAllCategories(search:string=''):Observable<any>{
    return this.http.get<any>(`${this.apiUrl}/categories`,{
      params:{search}
    })
  }
  addCategorie(data:any):Observable<any>{
    return this.http.post<any>(`${this.apiUrl}/categorie`,data)
  }
  updateCategorie(id:string,data:any):Observable<any>{
    return this.http.put<any>(`${this.apiUrl}/categorie/${id}`,data)
  }
  deleteCategorie(id:string):Observable<any>{
    return this.http.delete(`${this.apiUrl}/categorie/${id}`)
  }
}
