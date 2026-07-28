import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
  },
  {
    path: 'nosotros',
    loadComponent: () => import('./features/nosotros/nosotros.component').then(m => m.NosotrosComponent),
  },
  {
    path: 'especialidades',
    loadComponent: () => import('./features/especialidades/especialidades.component').then(m => m.EspecialidadesComponent),
  },
  {
    path: 'especialidades/:slug',
    loadComponent: () => import('./features/especialidades/especialidad-detail/especialidad-detail.component').then(m => m.EspecialidadDetailComponent),
  },
  {
    path: 'vida-estudiantil',
    loadComponent: () => import('./features/vida-estudiantil/vida-estudiantil.component').then(m => m.VidaEstudiantilComponent),
  },
  {
    path: 'noticias',
    loadComponent: () => import('./features/noticias/noticias.component').then(m => m.NoticiasComponent),
  },
  {
    path: 'noticias/:slug',
    loadComponent: () => import('./features/noticias/noticia-detail/noticia-detail.component').then(m => m.NoticiaDetailComponent),
  },
  {
    path: 'documentos',
    loadComponent: () => import('./features/documentos/documentos.component').then(m => m.DocumentosComponent),
  },
  {
    path: 'galeria',
    loadComponent: () => import('./features/galeria/galeria.component').then(m => m.GaleriaComponent),
  },
  {
    path: 'contacto',
    loadComponent: () => import('./features/contacto/contacto.component').then(m => m.ContactoComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
