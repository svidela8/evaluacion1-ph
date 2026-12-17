// 1. Clase abstracta base
export abstract class FiguraGeometrica {
  private nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  public getNombre(): string {
    return this.nombre;
  }

  public abstract calcularPerimetro(): number;
}

// 2. Clase Circulo (hereda de FiguraGeometrica)
export class Circulo extends FiguraGeometrica {
  private radio: number;

  constructor(radio: number) {
    super('Círculo');
    this.radio = radio;
  }

  public override calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}

// 3. Clase TrianguloEscaleno (hereda de FiguraGeometrica)
export class TrianguloEscaleno extends FiguraGeometrica {
  private ladoA: number;
  private ladoB: number;
  private ladoC: number;

  constructor(ladoA: number, ladoB: number, ladoC: number) {
    super('Triángulo Escaleno');
    this.ladoA = ladoA;
    this.ladoB = ladoB;
    this.ladoC = ladoC;
  }

  public override calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }
}

// 4. Clase TrianguloEquilatero (hereda de TrianguloEscaleno)
export class TrianguloEquilatero extends TrianguloEscaleno {
  constructor(ladoA: number) {
    super(ladoA, ladoA, ladoA);
  }
}