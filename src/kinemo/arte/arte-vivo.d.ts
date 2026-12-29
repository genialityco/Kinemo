export function arteVivo(lienzo: HTMLCanvasElement, opciones: {
  imagen: HTMLImageElement; escenario: Element; zona?: Element | null; despejar?: Element[];
  figuras?: number[]; entrada?: string; relevo?: Element | null; semilla?: number;
}): { repetir(semilla?: number): void };
