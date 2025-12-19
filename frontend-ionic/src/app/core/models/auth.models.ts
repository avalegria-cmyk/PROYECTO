export interface Usuario {
    id: number;
    nombre: string;
    email: string;
    foto_perfil?: string;
    telefono?: string;
    google_id?: string;
    email_verified_at?: string;
    rol?: 'usuario' | 'admin'; // Sistema de roles
    created_at: string;
    updated_at: string;
}

export interface AuthResponse {
    success: boolean;
    message: string;
    data?: {
        usuario: Usuario;
        access_token: string;
        token_type: string;
    };
    errors?: any;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    nombre: string;
    email: string;
    password: string;
    password_confirmation: string;
    telefono?: string;
}
