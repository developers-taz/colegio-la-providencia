import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { NOTICIAS_MOCK } from '../../data/mock/noticias.mock';
import { Noticia } from '../../core/models';

type Categoria = 'all' | Noticia['categoria'];

@Component({
  selector: 'app-noticias',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent],
  templateUrl: './noticias.component.html',
})
export class NoticiasComponent {
  allNoticias = NOTICIAS_MOCK;
  filtro = signal<Categoria>('all');

  categorias: { value: Categoria; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'academico', label: 'Académico' },
    { value: 'deportivo', label: 'Deportivo' },
    { value: 'cultural', label: 'Cultural' },
    { value: 'institucional', label: 'Institucional' },
  ];

  get noticiasFiltradas() {
    const f = this.filtro();
    return f === 'all' ? this.allNoticias : this.allNoticias.filter(n => n.categoria === f);
  }

  setFiltro(cat: Categoria) { this.filtro.set(cat); }

  formatDate(d: string): string {
    return new Date(d).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  categoriaLabel(cat: string): string {
    const map: Record<string, string> = {
      academico: 'Académico', deportivo: 'Deportivo', cultural: 'Cultural',
      institucional: 'Institucional', tecnologia: 'Tecnología',
    };
    return map[cat] ?? cat;
  }
}
