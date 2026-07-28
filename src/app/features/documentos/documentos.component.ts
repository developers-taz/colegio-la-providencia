import { Component, signal } from '@angular/core';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { DOCUMENTOS_MOCK } from '../../data/mock/documentos.mock';
import { Documento } from '../../core/models';

type CatDoc = 'all' | Documento['categoria'];

@Component({
  selector: 'app-documentos',
  standalone: true,
  imports: [BreadcrumbComponent],
  templateUrl: './documentos.component.html',
})
export class DocumentosComponent {
  allDocs = DOCUMENTOS_MOCK;
  filtro = signal<CatDoc>('all');

  categorias: { value: CatDoc; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'reglamento', label: 'Reglamentos' },
    { value: 'protocolo', label: 'Protocolos' },
    { value: 'plan', label: 'Planes' },
    { value: 'calendario', label: 'Calendario' },
    { value: 'formulario', label: 'Formularios' },
  ];

  get docsFiltrados() {
    const f = this.filtro();
    return f === 'all' ? this.allDocs : this.allDocs.filter(d => d.categoria === f);
  }

  setFiltro(cat: CatDoc) { this.filtro.set(cat); }

  iconoTipo(tipo: string): string {
    return tipo === 'pdf' ? '📄' : tipo === 'docx' ? '📝' : '📊';
  }

  categoriaLabel(cat: string): string {
    const map: Record<string, string> = {
      reglamento: 'Reglamento', protocolo: 'Protocolo', plan: 'Plan',
      formulario: 'Formulario', calendario: 'Calendario',
    };
    return map[cat] ?? cat;
  }
}
