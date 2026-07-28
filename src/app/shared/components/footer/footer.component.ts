import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ESPECIALIDADES_MOCK } from '../../../data/mock/especialidades.mock';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  especialidades = ESPECIALIDADES_MOCK;

  links = [
    { label: 'Inicio', path: '/' },
    { label: 'Nosotros', path: '/nosotros' },
    { label: 'Especialidades', path: '/especialidades' },
    { label: 'Vida Estudiantil', path: '/vida-estudiantil' },
    { label: 'Noticias', path: '/noticias' },
    { label: 'Documentos', path: '/documentos' },
    { label: 'Galería', path: '/galeria' },
    { label: 'Contacto', path: '/contacto' },
  ];
}
