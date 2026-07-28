import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NOTICIAS_MOCK } from '../../data/mock/noticias.mock';
import { ESPECIALIDADES_MOCK } from '../../data/mock/especialidades.mock';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  noticias = NOTICIAS_MOCK.slice(0, 3);
  especialidades = ESPECIALIDADES_MOCK;

  stats = [
    { valor: '1958', etiqueta: 'Fundación' },
    { valor: '+400', etiqueta: 'Estudiantes' },
    { valor: '2', etiqueta: 'Especialidades Técnicas' },
    { valor: '40 há', etiqueta: 'Predio Escolar' },
  ];

  valores = [
    { icono: '🌱', titulo: 'Formación Técnica', descripcion: 'Egresados con título técnico de nivel medio reconocido por el Mineduc.' },
    { icono: '🤝', titulo: 'Vinculación Empresa', descripcion: 'Red de empresas asociadas para prácticas y alternancia laboral.' },
    { icono: '🏡', titulo: 'Internado', descripcion: 'Internado mixto con capacidad para estudiantes de toda la región.' },
    { icono: '🌿', titulo: 'Sustentabilidad', descripcion: 'Formación orientada al desarrollo agrícola y forestal responsable.' },
  ];

  formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    return d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  categoriaLabel(cat: string): string {
    const map: Record<string, string> = {
      academico: 'Académico', deportivo: 'Deportivo', cultural: 'Cultural',
      institucional: 'Institucional', tecnologia: 'Tecnología',
    };
    return map[cat] ?? cat;
  }
}
