import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class RegisterPage implements OnInit {
  nombre: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  telefono: string = '';
  acceptedTerms: boolean = false;

  showPassword: boolean = false;
  showConfirmPassword: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';

  // Mensajes de error específicos
  errors: any = {
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    // Si ya está autenticado, redirigir al home
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/arriendos']);
    }
  }

  /**
   * Toggle visibilidad de contraseña
   */
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  /**
   * Toggle visibilidad de confirmar contraseña
   */
  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  /**
   * Validar formulario
   */
  validateForm(): boolean {
    let isValid = true;
    this.errors = {
      nombre: '',
      email: '',
      password: '',
      confirmPassword: ''
    };

    // Validar nombre
    if (this.nombre.trim().length < 3) {
      this.errors.nombre = 'El nombre debe tener al menos 3 caracteres';
      isValid = false;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errors.email = 'Por favor ingresa un email válido';
      isValid = false;
    }

    // Validar contraseña
    if (this.password.length < 8) {
      this.errors.password = 'La contraseña debe tener al menos 8 caracteres';
      isValid = false;
    }

    // Validar confirmación de contraseña
    if (this.password !== this.confirmPassword) {
      this.errors.confirmPassword = 'Las contraseñas no coinciden';
      isValid = false;
    }

    return isValid;
  }

  /**
   * Registro con email y contraseña
   */
  async onRegister() {
    this.errorMessage = '';

    // Validación
    if (!this.validateForm()) {
      return;
    }

    if (!this.acceptedTerms) {
      this.errorMessage = 'Debes aceptar los términos y condiciones';
      return;
    }

    this.isLoading = true;

    const registerData = {
      nombre: this.nombre,
      email: this.email,
      password: this.password,
      password_confirmation: this.confirmPassword,
      telefono: this.telefono || undefined
    };

    this.authService.register(registerData)
      .subscribe({
        next: (response) => {
          console.log('Registro exitoso:', response);
          this.isLoading = false;

          // Navegar al home
          this.router.navigate(['/arriendos']);
        },
        error: (error) => {
          console.error('Error en registro:', error);
          this.isLoading = false;

          if (error.error && error.error.errors) {
            // Errores de validación de Laravel
            const backendErrors = error.error.errors;
            if (backendErrors.email) {
              this.errors.email = backendErrors.email[0];
            }
            if (backendErrors.nombre) {
              this.errors.nombre = backendErrors.nombre[0];
            }
            if (backendErrors.password) {
              this.errors.password = backendErrors.password[0];
            }
          } else if (error.error && error.error.message) {
            this.errorMessage = error.error.message;
          } else {
            this.errorMessage = 'Error al crear la cuenta. Inténtalo de nuevo.';
          }
        }
      });
  }

  /**
   * Registro con Google OAuth
   */
  async onGoogleRegister() {
    console.log('Google Register - To be implemented');
    // TODO: Implementar Google OAuth con Capacitor
    this.errorMessage = 'Google Sign Up estará disponible próximamente';
  }
}
