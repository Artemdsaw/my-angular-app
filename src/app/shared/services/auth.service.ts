import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private tokenKey = 'auth_token'; 
  
  
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private router: Router) { }

 
  login(username: string, password: string): Observable<boolean> {
    
    return of(true).pipe(
      delay(1000), 
        tap(() => {
        const fakeToken = 'header.payload.signature_fake_jwt_token_' + Math.random();
        localStorage.setItem(this.tokenKey, fakeToken);
        
        this.isAuthenticatedSubject.next(true);
      })
    );
  }

  
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }


  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }
  
  isAuthenticated(): boolean {
    return this.hasToken();
  }
}