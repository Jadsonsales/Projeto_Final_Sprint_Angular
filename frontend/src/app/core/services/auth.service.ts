import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Usuario } from '../models/usuario.model';

const API_URL = 'http://localhost:3001';
const SESSION_KEY = 'ford_dashboard_logged_user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  // Busca o usuário no back-end (POST /login) e valida usuário/senha
  login(nome: string, senha: string): Observable<boolean> {
    return this.http
      .post<{ id: number | string; nome: string; email: string }>(
        `${API_URL}/login`,
        { nome, senha }
      )
      .pipe(
        map((usuario) => {
          sessionStorage.setItem(SESSION_KEY, JSON.stringify(usuario));
          return true;
        }),
        catchError(() => of(false))
      );
  }

  logout(): void {
    sessionStorage.removeItem(SESSION_KEY);
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem(SESSION_KEY);
  }

  getLoggedUser(): Usuario | null {
    const data = sessionStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  }
}
