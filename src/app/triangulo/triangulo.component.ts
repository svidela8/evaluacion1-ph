import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonItem, IonInput, IonButton, IonText, IonImg 
} from '@ionic/angular';
import { TrianguloEscaleno } from '../modelo/figuras';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
    IonItem, IonInput, IonButton, IonText, IonImg
  ]
})
export class TrianguloComponent {
  ladoAStr: string = '';
  ladoBStr: string = '';
  ladoCStr: string = '';
  resultado: string = '';

  calcularPerimetro() {
    const ladoA = parseFloat(this.ladoAStr);
    const ladoB = parseFloat(this.ladoBStr);
    const ladoC = parseFloat(this.ladoCStr);

    if (!isNaN(ladoA) && !isNaN(ladoB) && !isNaN(ladoC) && ladoA > 0 && ladoB > 0 && ladoC > 0) {
      const triangulo = new TrianguloEscaleno(ladoA, ladoB, ladoC);
      const perimetro = triangulo.calcularPerimetro();
      this.resultado = `El perímetro es ${perimetro.toFixed(2)} cm`;
    } else {
      this.resultado = 'Por favor, ingrese valores válidos mayores a 0 para los tres lados.';
    }
  }
}