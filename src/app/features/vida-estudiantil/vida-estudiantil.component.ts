import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbComponent } from '../../shared/components/breadcrumb/breadcrumb.component';

@Component({
  selector: 'app-vida-estudiantil',
  standalone: true,
  imports: [RouterLink, BreadcrumbComponent],
  templateUrl: './vida-estudiantil.component.html',
})
export class VidaEstudiantilComponent {
  actividades = [
    { icono: '🥁', nombre: 'Banda Escolar', descripcion: 'Banda de 48 integrantes que representa al liceo en actos cívicos y festivales regionales.', imagen: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&q=80&fit=crop' },
    { icono: '💃', nombre: 'Ballet Folklórico', descripcion: 'Elenco de danza folklórica chilena y latinoamericana con presentaciones en la región.', imagen: 'https://images.unsplash.com/photo-1604077803820-7a7ec80ecc23?w=600&q=80&fit=crop' },
    { icono: '⚽', nombre: 'Deportes', descripcion: 'Fútbol, básquetbol, voleibol, atletismo y tenis de mesa. Participación en torneos comunales y provinciales.', imagen: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600&q=80&fit=crop' },
    { icono: '🎵', nombre: 'Taller de Música', descripcion: 'Guitarra, canto y composición musical para estudiantes de todos los niveles.', imagen: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&q=80&fit=crop' },
    { icono: '♟️', nombre: 'Ajedrez', descripcion: 'Club de ajedrez con participación en torneos escolares de La Araucanía.', imagen: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=600&q=80&fit=crop' },
    { icono: '🧮', nombre: 'Taller de Matemática', descripcion: 'Refuerzo y profundización de matemáticas para estudiantes que buscan PSU o continuidad de estudios.', imagen: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&q=80&fit=crop' },
  ];
}
