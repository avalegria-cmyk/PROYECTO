import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest, Usuario } from '../models/auth.models';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject = new BehaviorSubject<Usuario | null>(null);
    public currentUser$ = this.currentUserSubject.asObservable();

    private readonly TOKEN_KEY = 'bacan_city_token';
    private readonly USER_KEY = 'bacan_city_user';

    constructor(private http: HttpClient) {
        this.loadStoredUser();
    }

    /**
     * Cargar usuario almacenado en localStorage
     */
    private loadStoredUser(): void {
        const token = this.getToken();
        const userStr = localStorage.getItem(this.USER_KEY);

        if (token && userStr) {
            try {
                const user: Usuario = JSON.parse(userStr);
                this.currentUserSubject.next(user);
            } catch (error) {
                console.error('Error loading stored user:', error);
                this.logout();
            }
        }
    }

    /**
     * RF01: Login con email y contraseña
     */
    login(credentials: LoginRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login`, credentials)
            .pipe(
                tap(response => {
                    if (response.success && response.data) {
                        this.setSession(response.data.usuario, response.data.access_token);
                    }
                })
            );
    }

    /**
     * RF01: Registro de nuevo usuario
     */
    register(userData: RegisterRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/register`, userData)
            .pipe(
                tap(response => {
                    if (response.success && response.data) {
                        this.setSession(response.data.usuario, response.data.access_token);
                    }
                })
            );
    }

    /**
     * RF02: Login con Google OAuth
     */
    loginGoogle(googleToken: string): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${environment.apiUrl}/auth/login/google`, {
            google_token: googleToken
        }).pipe(
            tap(response => {
                if (response.success && response.data) {
                    this.setSession(response.data.usuario, response.data.access_token);
                }
            })
        );
    }

    /**
     * Cerrar sesión
     */
    logout(): Observable<any> {
        const headers = this.getAuthHeaders();

        return this.http.post(`${environment.apiUrl}/logout`, {}, { headers })
            .pipe(
                tap(() => {
                    this.clearSession();
                })
            );
    }

    /**
     * Obtener usuario actual
     */
    getCurrentUser(): Observable<any> {
        const headers = this.getAuthHeaders();

        return this.http.get(`${environment.apiUrl}/user`, { headers })
            .pipe(
                tap((response: any) => {
                    if (response.success && response.data) {
                        this.currentUserSubject.next(response.data);
                        localStorage.setItem(this.USER_KEY, JSON.stringify(response.data));
                    }
                })
            );
    }

    /**
     * Establecer sesión de usuario
     */
    private setSession(usuario: Usuario, token: string): void {
        localStorage.setItem(this.TOKEN_KEY, token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(usuario));
        this.currentUserSubject.next(usuario);
    }

    /**
     * Limpiar sesión
     */
    private clearSession(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
        this.currentUserSubject.next(null);
    }

    /**
     * Obtener token actual
     */
    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    /**
     * Verificar si el usuario está autenticado
     */
    isAuthenticated(): boolean {
        return !!this.getToken();
    }

    /**
     * Obtener headers con autenticación
     */
    private getAuthHeaders(): HttpHeaders {
        const token = this.getToken();
        return new HttpHeaders({
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        });
    }

    /**
     * Obtener usuario actual (valor sincrónico)
     */
    get currentUserValue(): Usuario | null {
        return this.currentUserSubject.value;
    }

    /**
     * Verificar si el usuario actual es administrador
     */
    isAdmin(): boolean {
        const user = this.currentUserValue;
        return user?.rol === 'admin';
    }
}
