import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { enviroments } from '../../../../enviroments/enviroments';
import { Observable } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor(private http: HttpClient, private router: Router) {}

  register(data: any): Observable<any> {
    return this.http.post(`${enviroments.baseUrl}auth/signup`, data);
  }
  login(data: any): Observable<any> {
    return this.http.post(`${enviroments.baseUrl}auth/signin`, data);
  }
  decodeToken() {
    try {
      const decoded = jwtDecode(this.getToken()!);
      console.log(decoded);
    } catch (err) {
      console.log('Invalid token');
      this.logout();
    }
  }
  saveToken(token: string) {
    localStorage.setItem('authToken', token);
  }
  getToken(): string | null {
    if (localStorage.getItem('authToken') === 'undefined') {
      return null;
    }
    return localStorage.getItem('authToken');
  }
  isAuthenticated(): boolean {
    return !!this.getToken();
  }
  logout() {
    // localStorage.removeItem('authToken');
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
