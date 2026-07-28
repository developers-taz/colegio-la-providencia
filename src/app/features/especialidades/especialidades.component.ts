import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';
import { ESPECIALIDADES_MOCK } from '../../data/mock/especialidades.mock';

@Component({
  selector: 'app-especialidades',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent],
  templateUrl: './especialidades.component.html',
})
export class EspecialidadesComponent {
  especialidades = ESPECIALIDADES_MOCK;
}
