import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { AppHeaderComponent } from '../../shared/components/app-header/app-header.component';


// Declarar Leaflet
declare var L: any;

@Component({
  selector: 'app-ir-casa',
  templateUrl: './ir-casa.page.html',
  styleUrls: ['./ir-casa.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, AppHeaderComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class IrCasaPage {
  location: string = '';
  address: string = '';
  whatsapp: string = '';
  lat: number = -0.25;
  lng: number = -79.17;
  private map: any;
  currentUser: string = 'Usuario';


  constructor(
    private navCtrl: NavController,
    private route: ActivatedRoute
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

  // Ionic lifecycle: Se ejecuta ANTES de que la vista entre
  ionViewWillEnter() {
    // Obtener parámetros cada vez que entramos a la vista
    this.route.queryParams.subscribe(params => {
      this.location = params['location'] || 'Luz de America, Santo Domingo';
      this.address = params['address'] || 'i-MVW+9RX, Luz de América';
      this.whatsapp = params['whatsapp'] || '593963483452';
      this.lat = parseFloat(params['lat']) || -0.25;
      this.lng = parseFloat(params['lng']) || -79.17;

      console.log('IrCasa loaded with:', { location: this.location, address: this.address, whatsapp: this.whatsapp });
    });
  }

  // Ionic lifecycle: Se ejecuta DESPUÉS de que la vista haya entrado
  ionViewDidEnter() {
    // Destruir mapa anterior si existe
    if (this.map) {
      this.map.remove();
      this.map = null;
    }

    // Cargar el mapa con un pequeño delay
    setTimeout(() => this.loadMap(), 300);
  }

  loadMap() {
    if (typeof L === 'undefined') {
      console.error('Leaflet not loaded');
      return;
    }

    const mapContainer = document.getElementById('map');
    if (!mapContainer) {
      console.error('Map container not found');
      return;
    }

    this.map = L.map('map', {
      zoomControl: false,
      attributionControl: false
    }).setView([this.lat, this.lng], 15);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(this.map);

    // Crear icono personalizado
    const customIcon = L.divIcon({
      html: `
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
          <path opacity="0.5" d="M19.7165 20.3624C21.143 19.5846 22 18.5873 22 17.5C22 16.3475 21.0372 15.2961 19.4537 14.5C17.6226 13.5794 14.9617 13 12 13C9.03833 13 6.37738 13.5794 4.54631 14.5C2.96285 15.2961 2 16.3475 2 17.5C2 18.6525 2.96285 19.7039 4.54631 20.5C6.37738 21.4206 9.03833 22 12 22C15.1066 22 17.8823 21.3625 19.7165 20.3624Z" fill="#E2574C"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M5 8.51464C5 4.9167 8.13401 2 12 2C15.866 2 19 4.9167 19 8.51464C19 12.0844 16.7658 16.2499 13.2801 17.7396C12.4675 18.0868 11.5325 18.0868 10.7199 17.7396C7.23416 16.2499 5 12.0844 5 8.51464ZM12 11C13.1046 11 14 10.1046 14 9C14 7.89543 13.1046 7 12 7C10.8954 7 10 7.89543 10 9C10 10.1046 10.8954 11 12 11Z" fill="#E2574C"/>
        </svg>`,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      className: 'custom-pin-marker'
    });

    L.marker([this.lat, this.lng], { icon: customIcon }).addTo(this.map);
  }

  // Cleanup al salir de la vista
  ionViewWillLeave() {
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
  }

  goBack() {
    this.navCtrl.back();
  }
}
