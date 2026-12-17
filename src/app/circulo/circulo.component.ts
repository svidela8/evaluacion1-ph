import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonItem, IonInput, IonButton, IonText, IonImg 
} from '@ionic/angular';
import { Circulo } from '../modelo/figuras';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonItem, IonInput, IonButton, IonText, IonImg
  ]
})
export class CirculoComponent {
  radioStr: string = '';
  resultado: string = '';

  calcularPerimetro() {
    const radio = parseFloat(this.radioStr);
    if (!isNaN(radio) && radio > 0) {
      const circulo = new Circulo(radio);
      const perimetro = circulo.calcularPerimetro();
      this.resultado = `El perímetro es ${perimetro.toFixed(2)} cm`;
    } else {
      this.resultado = 'Por favor, ingrese un radio válido mayor a 0.';
    }
  }
}