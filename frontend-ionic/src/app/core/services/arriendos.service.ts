import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, Arriendo, Resena } from '../models/arriendo.models';

@Injectable({
    providedIn: 'root'
})
export class ArriendosService {
    private readonly baseUrl = environment.apiUrl.replace('/api', '');

    constructor(private http: HttpClient) { }

    /**
     * RF07-RF08: Listar arriendos con filtros
     */
    getArriendos(filters?: any): Observable<ApiResponse<any>> {
        let params = new HttpParams();

        if (filters) {
            Object.keys(filters).forEach(key => {
                if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
                    params = params.set(key, filters[key]);
                }
            });
        }

        return this.http.get<ApiResponse>(`${environment.apiUrl}/arriendos`, { params })
            .pipe(
                map(response => {
                    if (response.success && response.data) {
                        // Procesar las imágenes de los arriendos
                        const data = Array.isArray(response.data) ? response.data :
                            (response.data.data ? response.data.data : []);
                        const processedData = data.map((arriendo: Arriendo) => this.processImagenes(arriendo));

                        if (response.data.data) {
                            response.data.data = processedData;
                        } else {
                            response.data = processedData;
                        }
                    }
                    return response;
                })
            );
    }

    /**
     * RF09: Obtener detalle de arriendo
     */
    getArriendoById(id: number): Observable<ApiResponse<Arriendo>> {
        return this.http.get<ApiResponse<Arriendo>>(`${environment.apiUrl}/arriendos/${id}`)
            .pipe(
                map(response => {
                    if (response.success && response.data) {
                        response.data = this.processImagenes(response.data);
                    }
                    return response;
                })
            );
    }

    /**
     * RF07: Obtener arriendos destacados
     */
    getDestacados(): Observable<ApiResponse<Arriendo[]>> {
        return this.http.get<ApiResponse<Arriendo[]>>(`${environment.apiUrl}/arriendos/destacados`)
            .pipe(
                map(response => {
                    if (response.success && response.data) {
                        response.data = response.data.map(arriendo => this.processImagenes(arriendo));
                    }
                    return response;
                })
            );
    }

    /**
     * RF09: Obtener reseñas de un arriendo
     */
    getResenas(id: number): Observable<ApiResponse<Resena[]>> {
        return this.http.get<ApiResponse<Resena[]>>(`${environment.apiUrl}/arriendos/${id}/resenas`);
    }

    /**
     * RF09: Agregar reseña a un arriendo
     */
    agregarResena(id: number, data: { calificacion: number; comentario: string }): Observable<ApiResponse> {
        return this.http.post<ApiResponse>(`${environment.apiUrl}/arriendos/${id}/resenas`, data);
    }

    /**
     * Procesar URLs de imágenes: convertir rutas relativas a URLs completas
     */
    private processImagenes(arriendo: any): any {
        if (arriendo.imagenes && Array.isArray(arriendo.imagenes)) {
            arriendo.imagenes = arriendo.imagenes.map((img: any) => {
                // Si la imagen ya tiene una URL completa, dejarla como está
                if (img.url && (img.url.startsWith('http://') || img.url.startsWith('https://'))) {
                    return img;
                }
                // Convertir ruta relativa a URL completa
                return {
                    ...img,
                    url: img.url ? `${this.baseUrl}/${img.url}` : img.url
                };
            });
        }
        return arriendo;
    }
}
