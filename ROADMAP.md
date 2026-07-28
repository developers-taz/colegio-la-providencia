# Roadmap — Sitio Web La Providencia

> Plan de desarrollo completo del sitio web institucional

---

## Visión general

```
FASE 1 (actual) ──→ FASE 2 ──→ FASE 3 ──→ FASE 4 ──→ FASE 5
Prototipo          Backend     Integración  Deploy      Mantenimiento
Visual             FastAPI     Angular+API  VPS         Continuo
```

---

## FASE 1 — Prototipo Visual ✅ COMPLETADA

**Stack:** Angular 21 + Tailwind CSS 4 + Mock Data  
**Objetivo:** Definir y aprobar el diseño visual antes de invertir en backend

### Entregables completados
- [x] Angular 21 con standalone components y lazy loading
- [x] Tailwind CSS 4 con PostCSS — Design system completo
- [x] 8 páginas principales con diseño premium
- [x] 4 páginas de detalle (2 especialidades, noticia, 404)
- [x] Navbar responsive con dropdowns
- [x] Footer institucional completo
- [x] Mock data realista (noticias, especialidades, galería, documentos)
- [x] Filtros dinámicos (noticias, galería, documentos)
- [x] Lightbox en galería
- [x] Formulario de contacto (sin envío real)
- [x] Responsive: móvil, tablet, escritorio
- [x] Build sin errores de compilación

### Pendiente de aprobación visual
- [ ] Revisión del cliente
- [ ] Ajustes de colores / tipografía
- [ ] Ajustes de contenido institucional
- [ ] **Aprobación formal** → paso a Fase 2

---

## FASE 2 — Backend (pendiente de aprobación visual)

**Stack:** FastAPI + PostgreSQL + SQLAlchemy + Alembic  
**Objetivo:** API REST para manejar contenido dinámico

### Módulos planificados
- [ ] Autenticación (admin del liceo)
- [ ] CRUD Noticias con imágenes
- [ ] CRUD Documentos con subida de archivos
- [ ] Galería con categorías
- [ ] Configuración del sitio (texto de hero, contacto, etc.)
- [ ] Formulario de contacto → email
- [ ] Postulaciones → base de datos

### Estructura de BD (preliminar)
```
noticias        (id, titulo, slug, contenido, imagen, categoria, fecha, autor)
especialidades  (id, nombre, slug, descripcion, modulos jsonb)
galeria         (id, titulo, imagen, categoria, fecha)
documentos      (id, nombre, archivo, categoria, tipo, fecha)
contacto_msgs   (id, nombre, email, telefono, asunto, mensaje, leido, fecha)
```

---

## FASE 3 — Integración Angular + API

**Objetivo:** Reemplazar mock data por llamadas HTTP reales

### Cambios en Angular
- [ ] Crear `ApiService` (HttpClient)
- [ ] Crear `NoticiaService`, `EspecialidadService`, etc.
- [ ] Reemplazar imports de mock por servicios
- [ ] Manejar estados de carga (loading skeleton)
- [ ] Manejo de errores 404 / sin conexión
- [ ] Paginación en noticias y galería

---

## FASE 4 — Deploy y Producción

**Stack:** VPS Linux + Nginx + Docker + SSL (Let's Encrypt)

### Infraestructura
- [ ] Dominio: laprovidencia.cl (ya existe)
- [ ] VPS: DigitalOcean / Contabo / Hetzner
- [ ] Docker Compose: Angular build + FastAPI + PostgreSQL + Nginx
- [ ] SSL automático con Let's Encrypt
- [ ] Backup automático de base de datos

### Panel de administración
- [ ] Panel simple para que la secretaría del liceo gestione noticias y documentos
- [ ] Autenticación segura
- [ ] Editor de texto enriquecido (Quill o TipTap)

---

## FASE 5 — Mantenimiento y evolución

- [ ] Google Analytics integrado
- [ ] SEO: meta tags, sitemap.xml, robots.txt
- [ ] Open Graph para compartir en redes
- [ ] Optimización de imágenes (WebP, lazy loading)
- [ ] PWA (Progressive Web App) para acceso offline
- [ ] Módulo de postulaciones online
- [ ] Integración con SIGE (Sistema de Información de Gestión Escolar)

---

## Estado actual

| Fase | Estado | Fecha estimada |
|------|--------|---------------|
| 1 — Prototipo Visual | ✅ Completada | Junio 2024 |
| 2 — Backend FastAPI | ⏳ Pendiente aprobación visual | TBD |
| 3 — Integración | ⏳ Pendiente | TBD |
| 4 — Deploy | ⏳ Pendiente | TBD |
| 5 — Mantenimiento | ⏳ Pendiente | Continuo |

---

> **Regla de oro:** No avanzar a la Fase 2 hasta que el cliente apruebe formalmente el diseño visual de la Fase 1.

---

*Roadmap v1.0 — actualizado al cierre de la Fase 1*
