export interface Noticia {
  id: number;
  slug: string;
  titulo: string;
  resumen: string;
  contenido: string;
  categoria: 'academico' | 'deportivo' | 'cultural' | 'institucional' | 'tecnologia';
  imagen: string;
  fecha: string;
  autor?: string;
  destacada?: boolean;
}
