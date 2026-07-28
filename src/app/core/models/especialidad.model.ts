export interface Modulo {
  nombre: string;
  horas: number;
}

export interface Especialidad {
  id: number;
  slug: string;
  nombre: string;
  nombreCorto: string;
  descripcion: string;
  descripcionLarga: string;
  imagen: string;
  imagenHero: string;
  icono: string;
  color: string;
  salidas: string[];
  modulos: Modulo[];
  duracion: string;
  titulo: string;
}
