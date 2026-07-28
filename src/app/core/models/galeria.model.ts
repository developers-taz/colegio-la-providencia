export interface GaleriaItem {
  id: number;
  titulo: string;
  descripcion?: string;
  imagen: string;
  categoria: 'academico' | 'deportivo' | 'cultural' | 'internado' | 'campo' | 'ceremonia';
  fecha?: string;
}
