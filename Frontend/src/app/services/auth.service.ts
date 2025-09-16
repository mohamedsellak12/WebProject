import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/api';

  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  private userSubject = new BehaviorSubject<any>(null);
  public user$ = this.userSubject.asObservable();

  constructor(private http: HttpClient) {
    const token = localStorage.getItem('authToken');
    this.isAuthenticatedSubject.next(!!token);
    this.loadUser().subscribe()
   
  }

  loadUser(): Observable<any> {
  const token = localStorage.getItem('authToken');
  if (token) {
    return this.http.get<any>(`${this.apiUrl}/user`).pipe(
      tap(user => this.userSubject.next(user)),
      catchError(() => {
        this.userSubject.next(null);
        return of(null);
      })
    );
  }
  return of(null);
}


  login(credentials: { email: string; password: string }): Observable<any> {
   
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: any) => {
        localStorage.setItem('authToken', response.token);
        this.isAuthenticatedSubject.next(true);
      })
    );
  }
 

   
  registre(data:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/register`,data)
  }
  isLoggedIn():boolean{
    return !!localStorage.getItem('authToken');
  }
 getUser(): Observable<any> {
    return this.user$;
  }
  logout(): Observable<any> {
     this.userSubject.next(null);
    return this.http.post(`${this.apiUrl}/logout`, {}).pipe(
      tap(() => {
        localStorage.removeItem('authToken');
        this.isAuthenticatedSubject.next(false);
      })
    );
  }
  forgetPassword(email:string):Observable<any>{
    return this.http.post(`${this.apiUrl}/forgot-password`,{email})
  }
  resetPassword(data:any):Observable<any>{
    return this.http.post(`${this.apiUrl}/reset-password`,data)
  }
  updateUserInfos(data:any):Observable<any>{
    return this.http.put(`${this.apiUrl}/user`, data)
  }
  updateUserPassword(data:{current_password:string,
    new_password:string,new_password_confirmation:string}):Observable<any>{
      return this.http.put(`${this.apiUrl}/user/password`,data)
    }
  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }



}
