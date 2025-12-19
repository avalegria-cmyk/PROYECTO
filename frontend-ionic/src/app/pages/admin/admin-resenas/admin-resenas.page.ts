import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ FormsModule
import { IonicModule } from '@ionic/angular';
import { ResenasService, Resena } from '../../../core/services/resenas.service';

@Component({
  selector: 'app-admin-resenas',
  templateUrl: './admin-resenas.page.html',
  styleUrls: ['./admin-resenas.page.scss'],
  standalone: true, // ✅ Standalone
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdminResenasPage implements OnInit {

  // ============================================
  // ✅ Declaración de propiedades TypeScript
  // ============================================

  // ✅ Variables tipo string
  comentario: string = '';
  nombreUsuario: string = '';
  arriendoTitulo: string = '';

  // ✅ Variables tipo number
  calificacion: number = 5;
  usuario_id: number = 0;
  arriendo_id: number = 0;

  // ✅ Arrays de objetos
  resenas: Resena[] = [];

  // Estado
  selectedResena: Resena | null = null;
  isEditMode: boolean = false;
  isLoading: boolean = false;

  constructor(private resenasService: ResenasService) { }

  ngOnInit() {
    // ✅ Inicialización
    this.cargarResenas();
  }

  /**
   * Cargar todas las reseñas
   */
  cargarResenas() {
    this.isLoading = true;
    this.resenasService.getAllResenas().subscribe({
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
   * ✅ Función editar() - Seleccionar reseña para editar
   */
  editarResena(resena: Resena) {
    this.isEditMode = true;
    this.selectedResena = resena;

    this.calificacion = resena.calificacion;
    this.comentario = resena.comentario;
    this.nombreUsuario = resena.usuario?.nombre || 'Usuario';

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * ✅ Función actualizar() - Actualizar reseña
   */
  actualizarResena() {
    if (!this.selectedResena) return;

    const datosActualizados = {
      calificacion: this.calificacion,
      comentario: this.comentario
    };

    this.isLoading = true;
    this.resenasService.updateResena(this.selectedResena.id, datosActualizados).subscribe({
      next: (response) => {
        if (response.success) {
          alert('✅ Reseña actualizada exitosamente');
          this.resetForm();
          this.cargarResenas();
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al actualizar reseña:', error);
        alert('❌ Error al actualizar reseña');
        this.isLoading = false;
      }
    });
  }

  /**
   * ✅ Función eliminar() - Eliminar reseña
   */
  eliminarResena(id: number) {
    if (!confirm('¿Está seguro de eliminar esta reseña?')) {
      return;
    }

    this.isLoading = true;
    this.resenasService.deleteResena(id).subscribe({
      next: (response) => {
        if (response.success) {
          alert('✅ Reseña eliminada exitosamente');
          // ✅ Manipulación de arreglos
          this.resenas = this.resenas.filter(r => r.id !== id);
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al eliminar reseña:', error);
        alert('❌ Error al eliminar reseña');
        this.isLoading = false;
      }
    });
  }

  /**
   * ✅ Limpiar todo - Eliminar todas las reseñas
   */
  limpiarTodo() {
    if (!confirm('¿Está seguro de eliminar TODAS las reseñas? Esta acción es irreversible.')) {
      return;
    }

    const promesas = this.resenas.map(resena =>
      this.resenasService.deleteResena(resena.id).toPromise()
    );

    Promise.all(promesas).then(() => {
      this.resenas = []; // ✅ Vaciar arreglo
      alert('✅ Todas las reseñas han sido eliminadas');
    }).catch(error => {
      console.error('Error al limpiar todo:', error);
      alert('❌ Error al eliminar algunas reseñas');
    });
  }

  /**
   * Resetear formulario
   */
  resetForm() {
    this.calificacion = 5;
    this.comentario = '';
    this.nombreUsuario = '';
    this.selectedResena = null;
    this.isEditMode = false;
  }

  /**
   * Cancelar edición
   */
  cancelarEdicion() {
    this.resetForm();
  }

  /**
   * Obtener estrellas como array para el *ngFor
   */
  getStarsArray(rating: number): boolean[] {
    return Array(5).fill(false).map((_, index) => index < rating);
  }
}
