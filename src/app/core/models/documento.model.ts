export interface Documento {
  id: number;
  nombre: string;
  descripcion?: string;
  categoria: 'reglamento' | 'protocolo' | 'plan' | 'formulario' | 'calendario';
  archivo: string;
  tipo: 'pdf' | 'docx' | 'xlsx';
  fechaPublicacion: string;
  tamano?: string;
}
