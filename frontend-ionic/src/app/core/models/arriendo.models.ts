export interface Arriendo {
    id: number;
    titulo: string;
    descripcion: string;
    precio_mensual: number;
    precio_diario?: number;
    capacidad: number;
    categoria: string;
    sector: string;
    direccion: string;
    lat: number;
    lon: number;
    wifi: boolean;
    servicios_basicos?: boolean; // Servicios básicos incluidos
    caracteristicas: any;  // JSON array
    servicios_incluidos: any;  // JSON array
    fotos: FotoArriendo[];
    valoracion?: number;
    es_favorito?: boolean;
    contacto_nombre?: string; // Campo de contacto
    contacto_telefono?: string; // Campo de contacto
    created_at?: string;
    updated_at?: string;
}

export interface FotoArriendo {
    id: number;
    arriendo_id: number;
    ruta_foto: string;
    es_principal: boolean;
}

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
        foto_perfil?: string;
    };
}

export interface ApiResponse<T = any> {
    success: boolean;
    message?: string;
    data: T;
}
