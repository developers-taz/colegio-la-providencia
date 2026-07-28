import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '../../../shared/components/breadcrumb/breadcrumb.component';
import { NOTICIAS_MOCK } from '../../../data/mock/noticias.mock';
import { Noticia } from '../../../core/models';

@Component({
  selector: 'app-noticia-detail',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent],
  templateUrl: './noticia-detail.component.html',
})
export class NoticiaDetailComponent implements OnInit {
  noticia: Noticia | undefined;
  relacionadas: Noticia[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    this.noticia = NOTICIAS_MOCK.find(n => n.slug === slug);
    if (this.noticia) {
      this.relacionadas = NOTICIAS_MOCK
        .filter(n => n.id !== this.noticia!.id && n.categoria === this.noticia!.categoria)
        .slice(0, 2);
      if (this.relacionadas.length < 2) {
        const extra = NOTICIAS_MOCK
          .filter(n => n.id !== this.noticia!.id && !this.relacionadas.find(r => r.id === n.id))
          .slice(0, 2 - this.relacionadas.length);
        this.relacionadas = [...this.relacionadas, ...extra];
      }
    }
  }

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
