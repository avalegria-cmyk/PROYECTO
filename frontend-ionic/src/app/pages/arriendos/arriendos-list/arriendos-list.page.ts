import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { ArriendosService } from '../../../core/services/arriendos.service';
import { Arriendo } from '../../../core/models/arriendo.models';
import { AppHeaderComponent } from '../../../shared/components/app-header/app-header.component';
import { PropertyCardComponent } from '../../../shared/components/property-card/property-card.component';

@Component({
  selector: 'app-arriendos-list',
  templateUrl: './arriendos-list.page.html',
  styleUrls: ['./arriendos-list.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, AppHeaderComponent, PropertyCardComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]  // Permitir Web Components personalizados
})
export class ArriendosListPage implements OnInit {
  arriendos: Arriendo[] = [];
  destacados: Arriendo[] = [];
  isLoading = false;
  selectedCategory = '';

  categorias = [
    { value: '', label: 'Todos' },
    { value: 'cuarto', label: 'Cuarto' },
    { value: 'departamento', label: 'Departamento' },
    { value: 'casa', label: 'Casa' },
    { value: 'estudio', label: 'Estudio' },
    { value: 'residencia', label: 'Residencia' }
  ];

  filters = {
    search: '',
    categoria: '',
    capacidad: null,
    precio_min: null,
    precio_max: null
  };

  currentUser: string = 'Usuario';


  constructor(
    private navCtrl: NavController,
    private arriendosService: ArriendosService
  ) {
    // Obtener nombre de usuario de localStorage (key correcta del AuthService)
    const userStr = localStorage.getItem('bacan_city_user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        // Obtener solo el primer nombre
        const fullName = user.nombre || user.name || 'Usuario';
        this.currentUser = fullName.split(' ')[0];
      } catch (error) {
        this.currentUser = 'Usuario';
      }
    }
  }

  ngOnInit() {
    this.loadArriendos();
    this.loadDestacados();
  }

  loadArriendos() {
    this.isLoading = true;
    this.arriendosService.getArriendos(this.filters)
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.arriendos = response.data.data || response.data;
          }
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error loading arriendos:', err);
          this.isLoading = false;
        }
      });
  }

  loadDestacados() {
    this.arriendosService.getDestacados()
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.destacados = response.data;
          }
        },
        error: (err) => {
          console.error('Error loading destacados:', err);
        }
      });
  }

  onCategoryChange(category: string) {
    this.selectedCategory = category;
    this.filters.categoria = category;
    this.loadArriendos();
  }

  onArriendoClick(arriendoId: number) {
    // Navegar a detalle (lo implementaremos después)
    console.log('Arriendo clicked:', arriendoId);
    // this.router.navigate(['/arriendos', arriendoId]);
  }

  onFavoriteToggle(arriendoId: number) {
    // Implementar toggle favorito
    console.log('Toggle favorito:', arriendoId);
    // TODO: Integrar con FavoritosService
  }

  onFilterClick() {
    console.log('Filter clicked');
    const filterPanel = document.getElementById('filterPanel');
    if (filterPanel) {
      filterPanel.classList.toggle('active');
      console.log('Filter panel toggled, active:', filterPanel.classList.contains('active'));
    } else {
      console.error('Filter panel not found');
    }
  }

  goToArriendos() {
    // Ya estamos en arriendos, no hacer nada
    console.log('Already on arriendos page');
  }

  onPropertyClick(event: any) {
    const propertyData = event.detail;
    console.log('Navigate to detail with data:', propertyData);

    // Usar NavController para navegación limpia
    this.navCtrl.navigateForward('/arriendos-detalle', {
      queryParams: {
        price: propertyData.price,
        rating: propertyData.rating,
        title: propertyData.title,
        location: propertyData.location,
        images: propertyData.images
      }
    });
  }
}
