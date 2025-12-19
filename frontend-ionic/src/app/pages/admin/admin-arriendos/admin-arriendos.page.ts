import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // ✅ Importación de FormsModule
import { IonicModule } from '@ionic/angular';
import { ArriendosService } from '../../../core/services/arriendos.service';
import { Arriendo } from '../../../core/models/arriendo.models';

@Component({
  selector: 'app-admin-arriendos',
  templateUrl: './admin-arriendos.page.html',
  styleUrls: ['./admin-arriendos.page.scss'],
  standalone: true, // ✅ Uso de componentes Standalone
  imports: [IonicModule, CommonModule, FormsModule] // ✅ Configuración de imports
})
export class AdminArriendosPage implements OnInit {

  // ============================================
  // PARTE 2: Lógica y Data Binding
  // ✅ Declaración de propiedades en TypeScript
  // ============================================

  // ✅ Variables tipo string
  titulo: string = '';
  descripcion: string = '';
  direccion: string = '';
  sector: string = '';
  categoria: string = 'cuarto';
  contacto_nombre: string = '';
  contacto_telefono: string = '';

  // ✅ Variables tipo number
  precio_mensual: number = 0;
  capacidad: number = 1;

  // ✅ Manejo de arreglos de objetos
  arriendos: Arriendo[] = []; // Lista de arriendos

  // ✅ Inicialización de datos
  selectedArriendo: Arriendo | null = null; // Arriendo seleccionado para editar
  isEditMode: boolean = false; // Modo edición vs creación
  isLoading: boolean = false; // Estado de carga

  constructor(private arriendosService: ArriendosService) { }

  ngOnInit() {
    // ✅ Inicialización: Cargar arriendos al iniciar
    this.cargarArriendos();
  }

  // ============================================
  // PARTE 2: Creación de funciones en el componente
  // ============================================

  /**
   * Cargar todos los arriendos desde el backend
   */
  cargarArriendos() {
    this.isLoading = true;
    this.arriendosService.getArriendos().subscribe({
      next: (response) => {
        if (response.success) {
          // ✅ Manipulación de arreglos
          this.arriendos = response.data.data || response.data || [];
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar arriendos:', error);
        this.isLoading = false;
      }
    });
  }

  /**
   * ✅ Función agregar() - Crear nuevo arriendo
   * Demonstración de Two-way Data Binding y manipulación de arreglos
   */
  agregarArriendo() {
    // Validar campos requeridos
    if (!this.titulo || !this.descripcion || this.precio_mensual <= 0) {
      alert('Por favor, complete todos los campos requeridos');
      return;
    }

    const nuevoArriendo: Partial<Arriendo> = {
      titulo: this.titulo,
      descripcion: this.descripcion,
      precio_mensual: this.precio_mensual,
      capacidad: this.capacidad,
      categoria: this.categoria as any,
      direccion: this.direccion,
      sector: this.sector,
      contacto_nombre: this.contacto_nombre,
      contacto_telefono: this.contacto_telefono,
      wifi: true,
      servicios_basicos: true
    };

    this.isLoading = true;
    this.arriendosService.createArriendo(nuevoArriendo).subscribe({
      next: (response) => {
        if (response.success) {
          alert('✅ Arriendo creado exitosamente');
          // ✅ Manipulación de arreglos (agregar elementos)
          this.arriendos.push(response.data);
          this.resetForm();
          this.cargarArriendos(); // Recargar lista
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al crear arriendo:', error);
        alert('❌ Error al crear arriendo');
        this.isLoading = false;
      }
    });
  }

  /**
   * ✅ Función editar() - Seleccionar arriendo para editar
   */
  editarArriendo(arriendo: Arriendo) {
    this.isEditMode = true;
    this.selectedArriendo = arriendo;

    // Cargar datos en el formulario
    this.titulo = arriendo.titulo;
    this.descripcion = arriendo.descripcion || '';
    this.precio_mensual = arriendo.precio_mensual;
    this.capacidad = arriendo.capacidad;
    this.categoria = arriendo.categoria;
    this.direccion = arriendo.direccion || '';
    this.sector = arriendo.sector || '';
    this.contacto_nombre = arriendo.contacto_nombre || '';
    this.contacto_telefono = arriendo.contacto_telefono || '';

    // Scroll to top para ver el formulario
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * ✅ Función actualizar() - Actualizar arriendo existente
   */
  actualizarArriendo() {
    if (!this.selectedArriendo) return;

    const datosActualizados: Partial<Arriendo> = {
      titulo: this.titulo,
      descripcion: this.descripcion,
      precio_mensual: this.precio_mensual,
      capacidad: this.capacidad,
      categoria: this.categoria as any,
      direccion: this.direccion,
      sector: this.sector,
      contacto_nombre: this.contacto_nombre,
      contacto_telefono: this.contacto_telefono
    };

    this.isLoading = true;
    this.arriendosService.updateArriendo(this.selectedArriendo.id, datosActualizados).subscribe({
      next: (response) => {
        if (response.success) {
          alert('✅ Arriendo actualizado exitosamente');
          this.resetForm();
          this.cargarArriendos(); // Recargar lista
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al actualizar arriendo:', error);
        alert('❌ Error al actualizar arriendo');
        this.isLoading = false;
      }
    });
  }

  /**
   * ✅ Función eliminar() - Eliminar arriendo
   */
  eliminarArriendo(id: number) {
    if (!confirm('¿Está seguro de eliminar este arriendo?')) {
      return;
    }

    this.isLoading = true;
    this.arriendosService.deleteArriendo(id).subscribe({
      next: (response) => {
        if (response.success) {
          alert('✅ Arriendo eliminado exitosamente');
          // ✅ Manipulación de arreglos (eliminar elementos)
          this.arriendos = this.arriendos.filter(a => a.id !== id);
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al eliminar arriendo:', error);
        alert('❌ Error al eliminar arriendo');
        this.isLoading = false;
      }
    });
  }

  /**
   * ✅ Limpieza completa de arreglos (vaciar inventario)
   */
  limpiarTodo() {
    if (!confirm('¿Está seguro de eliminar TODOS los arriendos? Esta acción es irreversible.')) {
      return;
    }

    // Eliminar todos los arriendos uno por uno
    const promesas = this.arriendos.map(arriendo =>
      this.arriendosService.deleteArriendo(arriendo.id).toPromise()
    );

    Promise.all(promesas).then(() => {
      this.arriendos = []; // ✅ Vaciar arreglo completamente
      alert('✅ Todos los arriendos han sido eliminados');
    }).catch(error => {
      console.error('Error al limpiar todo:', error);
      alert('❌ Error al eliminar algunos arriendos');
    });
  }

  /**
   * Resetear formulario
   */
  resetForm() {
    this.titulo = '';
    this.descripcion = '';
    this.precio_mensual = 0;
    this.capacidad = 1;
    this.categoria = 'cuarto';
    this.direccion = '';
    this.sector = '';
    this.contacto_nombre = '';
    this.contacto_telefono = '';
    this.selectedArriendo = null;
    this.isEditMode = false;
  }

  /**
   * Cancelar edición
   */
  cancelarEdicion() {
    this.resetForm();
  }
}
