import { Component, signal } from '@angular/core';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { GALERIA_MOCK } from '../../data/mock/galeria.mock';
import { GaleriaItem } from '../../core/models';

type CatGal = 'all' | GaleriaItem['categoria'];

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [BreadcrumbComponent],
  templateUrl: './galeria.component.html',
})
export class GaleriaComponent {
  allItems = GALERIA_MOCK;
  filtro = signal<CatGal>('all');
  lightbox = signal<GaleriaItem | null>(null);

  categorias: { value: CatGal; label: string }[] = [
    { value: 'all', label: 'Todo' },
    { value: 'campo', label: 'Campo y Predio' },
    { value: 'academico', label: 'Académico' },
    { value: 'cultural', label: 'Cultural' },
    { value: 'deportivo', label: 'Deportivo' },
    { value: 'internado', label: 'Internado' },
    { value: 'ceremonia', label: 'Ceremonias' },
  ];

  get itemsFiltrados() {
    const f = this.filtro();
    return f === 'all' ? this.allItems : this.allItems.filter(i => i.categoria === f);
  }

  setFiltro(cat: CatGal) { this.filtro.set(cat); }
  openLightbox(item: GaleriaItem) { this.lightbox.set(item); }
  closeLightbox() { this.lightbox.set(null); }
}
