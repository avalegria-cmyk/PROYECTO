import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Arriendo } from '../../../core/models/arriendo.models';

@Component({
  selector: 'app-property-card',
  templateUrl: './property-card.component.html',
  styleUrls: ['./property-card.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class PropertyCardComponent {
  @Input() arriendo!: Arriendo;
  @Output() cardClick = new EventEmitter<number>();
  @Output() favoriteToggle = new EventEmitter<number>();

  onCardClick() {
    this.cardClick.emit(this.arriendo.id);
  }

  onFavoriteClick(event: Event) {
    event.stopPropagation();
    this.favoriteToggle.emit(this.arriendo.id);
  }

  get mainPhoto() {
    if (!this.arriendo.fotos || this.arriendo.fotos.length === 0) {
      return 'assets/images/placeholder-property.png';
    }
    const principal = this.arriendo.fotos.find(f => f.es_principal);
    return principal ? principal.ruta_foto : this.arriendo.fotos[0].ruta_foto;
  }

  get caracteristicasArray(): string[] {
    if (typeof this.arriendo.caracteristicas === 'string') {
      try {
        return JSON.parse(this.arriendo.caracteristicas);
      } catch {
        return [];
      }
    }
    return this.arriendo.caracteristicas || [];
  }
}
