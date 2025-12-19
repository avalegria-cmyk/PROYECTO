import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { AppHeaderComponent } from '../../../shared/components/app-header/app-header.component';

@Component({
  selector: 'app-arriendos-detalle',
  templateUrl: './arriendos-detalle.page.html',
  styleUrls: ['./arriendos-detalle.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, AppHeaderComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ArriendosDetallePage {
  price: string = '';
  rating: string = '';
  title: string = '';
  location: string = '';
  images: string = '[]';
  currentUser: string = 'Usuario';


  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController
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

  // Ionic lifecycle: Se ejecuta cada vez que entras a la vista
  ionViewWillEnter() {
    // Obtener datos de query params
    this.route.queryParams.subscribe(params => {
      this.price = params['price'] || '$ 0';
      this.rating = params['rating'] || '0';
      this.title = params['title'] || 'Propiedad';
      this.location = params['location'] || 'Ubicación';
      this.images = params['images'] || '[]';

      console.log('Detail page loaded with:', {
        price: this.price,
        rating: this.rating,
        title: this.title,
        location: this.location,
        images: this.images
      });
    });
  }

  // Ionic lifecycle: Se ejecuta después de que la vista haya entrado completamente
  ionViewDidEnter() {
    // Establecer atributos en los Web Components
    // Se ejecuta cada vez que la vista entra, garantizando que los componentes estén listos
    setTimeout(() => {
      const gallery = document.getElementById('imageGallery');
      const propertyInfo = document.getElementById('propertyInfo');

      if (gallery && this.images) {
        gallery.setAttribute('images', this.images);
        console.log('Gallery images set:', this.images);
      }

      if (propertyInfo) {
        propertyInfo.setAttribute('title', `${this.title}, ${this.location}`);
        propertyInfo.setAttribute('rating', this.rating);
        console.log('Property info set');
      }
    }, 200);
  }

  goToMap() {
    this.navCtrl.navigateForward('/ir-casa', {
      queryParams: {
        location: this.location,
        address: this.title,
        whatsapp: '593963483452',
        lat: -0.25,
        lng: -79.17
      }
    });
  }
}
