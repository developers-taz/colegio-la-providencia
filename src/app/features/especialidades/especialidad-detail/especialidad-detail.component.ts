import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '../../../shared/components/breadcrumb/breadcrumb.component';
import { ESPECIALIDADES_MOCK } from '../../../data/mock/especialidades.mock';
import { Especialidad } from '../../../core/models';

@Component({
  selector: 'app-especialidad-detail',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent],
  templateUrl: './especialidad-detail.component.html',
})
export class EspecialidadDetailComponent implements OnInit {
  especialidad: Especialidad | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug');
    this.especialidad = ESPECIALIDADES_MOCK.find(e => e.slug === slug);
  }
}
