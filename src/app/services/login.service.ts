import { computed, inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment.development';

interface LoginRequest {
  userName: string;
  password: string;
}

interface LoginResponse {
  response: string; // El token
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly url = environment.urlEmpleados
  private readonly request = "/Auth/Login"
  private readonly API_URL = this.url + this.request;
  private readonly TOKEN_KEY = 'auth_token';

  // Signal para el estado del token
  readonly token = signal<string | null>(this.getTokenFromStorage());
  readonly isAuthenticated = computed(() => !!this.token());

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.API_URL, credentials).pipe(
      tap(response => {
        this.setToken(response.response);
      })
    );
  }

  logout(): void {
    this.removeToken();
  }

  private setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    this.token.set(token);
  }

  private getTokenFromStorage(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  private removeToken(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.token.set(null);
  }

  getToken(): string | null {
    return this.token();
  }
}