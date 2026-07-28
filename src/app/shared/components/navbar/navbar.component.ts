import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
  children?: { label: string; path: string }[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  scrolled = signal(false);
  mobileOpen = signal(false);
  activeDropdown = signal<string | null>(null);

  navItems: NavItem[] = [
    { label: 'Inicio', path: '/' },
    {
      label: 'Nosotros',
      path: '/nosotros',
      children: [
        { label: '¿Quiénes Somos?', path: '/nosotros' },
        { label: 'Historia', path: '/nosotros#historia' },
        { label: 'Misión y Visión', path: '/nosotros#mision' },
      ],
    },
    {
      label: 'Especialidades',
      path: '/especialidades',
      children: [
        { label: 'Técnico Agropecuario', path: '/especialidades/tecnico-agropecuario' },
        { label: 'Técnico Forestal', path: '/especialidades/tecnico-forestal' },
      ],
    },
    { label: 'Vida Estudiantil', path: '/vida-estudiantil' },
    { label: 'Noticias', path: '/noticias' },
    { label: 'Documentos', path: '/documentos' },
    { label: 'Galería', path: '/galeria' },
    { label: 'Contacto', path: '/contacto' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 60);
  }

  toggleMobile() {
    this.mobileOpen.update(v => !v);
  }

  toggleDropdown(label: string) {
    this.activeDropdown.update(v => v === label ? null : label);
  }

  closeMobile() {
    this.mobileOpen.set(false);
    this.activeDropdown.set(null);
  }
}
