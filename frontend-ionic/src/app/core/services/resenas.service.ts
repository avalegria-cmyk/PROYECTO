import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Resena {
    id: number;
    usuario_id: number;
    reviewable_id: number;
    reviewable_type: string;
    calificacion: number;
    comentario: string;
    created_at: string;
    usuario?: {
        nombre: string;
        email: string;
    };
}

export interface ApiResponse<T = any> {
    success: boolean;
    message?: string;
    data: T;
    errors?: any;
}

@Injectable({
    providedIn: 'root'
})
export class ResenasService {

    constructor(private http: HttpClient) { }

    /**
     * Obtener reseñas de un arriendo específico
     */
    getResenasByArriendo(arriendoId: number): Observable<ApiResponse<Resena[]>> {
        return this.http.get<ApiResponse<Resena[]>>(`${environment.apiUrl}/arriendos/${arriendoId}/resenas`);
    }

    /**
     * Crear nueva reseña (usuario autenticado)
     */
    createResena(arriendoId: number, data: { calificacion: number; comentario: string }): Observable<ApiResponse<Resena>> {
        return this.http.post<ApiResponse<Resena>>(`${environment.apiUrl}/arriendos/${arriendoId}/resenas`, data);
    }

    /**
     * ADMIN: Obtener todas las reseñas
     */
    getAllResenas(): Observable<ApiResponse<Resena[]>> {
        return this.http.get<ApiResponse<Resena[]>>(`${environment.apiUrl}/admin/resenas`);
    }

    /**
     * Actualizar reseña (propias reseñas o admin)
     */
    updateResena(id: number, data: Partial<Resena>): Observable<ApiResponse<Resena>> {
        return this.http.put<ApiResponse<Resena>>(`${environment.apiUrl}/resenas/${id}`, data);
    }

    /**
     * Eliminar reseña (propias reseñas o admin)
     */
    deleteResena(id: number): Observable<ApiResponse> {
        return this.http.delete<ApiResponse>(`${environment.apiUrl}/resenas/${id}`);
    }
}
