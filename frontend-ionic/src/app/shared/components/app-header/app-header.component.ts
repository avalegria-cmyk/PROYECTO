import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-header',
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class AppHeaderComponent {
  private router = inject(Router);
  private alertController = inject(AlertController);

  @Input() username: string = 'Jenn';
  @Input() location: string = 'Luz de Americo, Santo Domingo';
  @Output() filterClick = new EventEmitter<void>();

  onFilterClick() {
    this.filterClick.emit();
  }

  async onLogout() {
    const alert = await this.alertController.create({
      header: 'Cerrar sesión',
      message: '¿Estás seguro que deseas cerrar sesión?',
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel'
        },
        {
          text: 'Salir',
          role: 'confirm',
          handler: () => {
            // Limpiar almacenamiento local
            localStorage.clear();
            // Navegar al login
            this.router.navigate(['/login']);
          }
        }
      ]
    });

    await alert.present();
  }
}
