import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class LoginPage implements OnInit {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  showPassword: boolean = false;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    // Si ya está autenticado, redirigir a arriendos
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
   * Login con email y contraseña
   */
  async onLogin() {
    this.errorMessage = '';

    // Validación básica
    if (!this.email || !this.password) {
      this.errorMessage = 'Por favor completa todos los campos';
      return;
    }

    this.isLoading = true;

    this.authService.login({ email: this.email, password: this.password })
      .subscribe({
        next: (response) => {
          console.log('Login exitoso:', response);
          this.isLoading = false;

          // Navegar a arriendos
          this.router.navigate(['/arriendos']);
        },
        error: (error) => {
          console.error('Error en login:', error);
          this.isLoading = false;

          if (error.status === 401) {
            this.errorMessage = 'Email o contraseña incorrectos';
          } else if (error.error && error.error.message) {
            this.errorMessage = error.error.message;
          } else {
            this.errorMessage = 'Error al iniciar sesión. Inténtalo de nuevo.';
          }
        }
      });
  }

  /**
   * Login con Google OAuth
   */
  async onGoogleLogin() {
    console.log('Google Login - To be implemented');
    // TODO: Implementar Google OAuth con Capacitor
    this.errorMessage = 'Google Login estará disponible próximamente';
  }
}
