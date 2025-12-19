import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { AppHeaderComponent } from '../../../shared/components/app-header/app-header.component';
import { ResenasService, Resena } from '../../../core/services/resenas.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-arriendos-detalle',
  templateUrl: './arriendos-detalle.page.html',
  styleUrls: ['./arriendos-detalle.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, AppHeaderComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ArriendosDetallePage implements OnInit {
  // Datos del arriendo
  price: string = '';
  rating: string = '';
  title: string = '';
  location: string = '';
  images: string = '[]';
  arriendoId: number = 0;

  currentUser: string = 'Usuario';
  currentUserId: number = 0;

  // ✅ Variables para reseñas
  resenas: Resena[] = [];
  nuevaCalificacion: number = 5;
  nuevoComentario: string = '';

  // Edición
  resenaEditando: Resena | null = null;
  calificacionEdit: number = 5;
  comentarioEdit: string = '';

  isLoading: boolean = false;
  isAuthenticated: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    private resenasService: ResenasService,
    private authService: AuthService
  ) {
    // Obtener datos de usuario
    const userStr = localStorage.getItem('bacan_city_user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        const fullName = user.nombre || user.name || 'Usuario';
        this.currentUser = fullName.split(' ')[0];
        this.currentUserId = user.id || 0;
      } catch (error) {
        this.currentUser = 'Usuario';
      }
    }

    this.isAuthenticated = this.authService.isAuthenticated();
  }

  ngOnInit() {
    // Cargar datos del arriendo
    this.route.queryParams.subscribe(params => {
      this.price = params['price'] || '$ 0';
      this.rating = params['rating'] || '0';
      this.title = params['title'] || 'Propiedad';
      this.location = params['location'] || 'Ubicación';
      this.images = params['images'] || '[]';
      this.arriendoId = parseInt(params['id']) || 1; // Asumimos ID por ahora

      // Cargar reseñas
      this.cargarResenas();
    });
  }

  ionViewWillEnter() {
    this.route.queryParams.subscribe(params => {
      this.price = params['price'] || '$ 0';
      this.rating = params['rating'] || '0';
      this.title = params['title'] || 'Propiedad';
      this.location = params['location'] || 'Ubicación';
      this.images = params['images'] || '[]';

      // Log de depuración
      console.log('Arrived with params:', {
        price: this.price,
        rating: this.rating,
        title: this.title,
        location: this.location
      });
    });
  }

  /**
   * ✅ Cargar reseñas del arriendo
   */
  cargarResenas() {
    this.isLoading = true;
    this.resenasService.getResenasByArriendo(this.arriendoId).subscribe({
      next: (response) => {
        if (response.success) {
          this.resenas = response.data;
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar reseñas:', error);
        this.isLoading = false;
      }
    });
  }

  /**
   * ✅ Agregar nueva reseña
   */
  agregarResena() {
    if (!this.isAuthenticated) {
      alert('Debes iniciar sesión para dejar una reseña');
      return;
    }

    if (!this.nuevoComentario.trim()) {
      alert('Por favor escribe un comentario');
      return;
    }

    const data = {
      calificacion: this.nuevaCalificacion,
      comentario: this.nuevoComentario
    };

    this.isLoading = true;
    this.resenasService.createResena(this.arriendoId, data).subscribe({
      next: (response) => {
        if (response.success) {
          alert('✅ Reseña agregada exitosamente');
          this.resenas.unshift(response.data); // Agregar al inicio
          this.nuevoComentario = '';
          this.nuevaCalificacion = 5;
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al crear reseña:', error);
        alert('❌ Error al crear reseña');
        this.isLoading = false;
      }
    });
  }

  /**
   * ✅ Iniciar edición de reseña
   */
  iniciarEdicion(resena: Resena) {
    this.resenaEditando = resena;
    this.calificacionEdit = resena.calificacion;
    this.comentarioEdit = resena.comentario;
  }

  /**
   * ✅ Guardar edición
   */
  guardarEdicion() {
    if (!this.resenaEditando) return;

    const data = {
      calificacion: this.calificacionEdit,
      comentario: this.comentarioEdit
    };

    this.isLoading = true;
    this.resenasService.updateResena(this.resenaEditando.id, data).subscribe({
      next: (response) => {
        if (response.success) {
          alert('✅ Reseña actualizada');
          this.cargarResenas();
          this.cancelarEdicion();
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al actualizar:', error);
        alert('❌ Error al actualizar reseña');
        this.isLoading = false;
      }
    });
  }

  /**
   * ✅ Cancelar edición
   */
  cancelarEdicion() {
    this.resenaEditando = null;
    this.calificacionEdit = 5;
    this.comentarioEdit = '';
  }

  /**
   * ✅ Eliminar reseña
   */
  eliminarResena(id: number) {
    if (!confirm('¿Eliminar esta reseña?')) return;

    this.isLoading = true;
    this.resenasService.deleteResena(id).subscribe({
      next: (response) => {
        if (response.success) {
          alert('✅ Reseña eliminada');
          this.resenas = this.resenas.filter(r => r.id !== id);
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al eliminar:', error);
        alert('❌ Error al eliminar reseña');
        this.isLoading = false;
      }
    });
  }

  /**
   * Verificar si la reseña es del usuario actual
   */
  esMiResena(resena: Resena): boolean {
    return resena.usuario_id === this.currentUserId;
  }

  /**
   * Obtener array de estrellas
   */
  getStarsArray(rating: number): boolean[] {
    return Array(5).fill(false).map((_, index) => index < rating);
  }

  goBack() {
    this.navCtrl.back();
  }

  goToMap() {
    this.navCtrl.navigateForward('/ir-casa');
  }
}
