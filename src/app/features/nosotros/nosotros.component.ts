import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent],
  templateUrl: './nosotros.component.html',
})
export class NosotrosComponent {
  equipo = [
    { nombre: 'María Isabel Aravena', cargo: 'Directora', imagen: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80&fit=crop&face' },
    { nombre: 'Rodrigo Bustamante', cargo: 'Jefe UTP', imagen: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80&fit=crop&face' },
    { nombre: 'Roberto Flores', cargo: 'Jefe Especialidad Agropecuaria', imagen: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80&fit=crop&face' },
    { nombre: 'Sandra Millahual', cargo: 'Jefe Especialidad Forestal', imagen: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&q=80&fit=crop&face' },
  ];

  hitos = [
    { anio: '1958', hecho: 'Fundación del liceo con apoyo de la Confederación Suiza.' },
    { anio: '1975', hecho: 'Inauguración del predio escolar de 40 hectáreas.' },
    { anio: '1990', hecho: 'Implementación formal de la especialidad Técnico Forestal.' },
    { anio: '2003', hecho: 'Construcción del internado moderno con capacidad para 120 estudiantes.' },
    { anio: '2015', hecho: 'Incorporación al programa de alternancia laboral del Mineduc.' },
    { anio: '2024', hecho: 'Inauguración del invernadero tecnológico y laboratorio de suelos.' },
  ];
}
