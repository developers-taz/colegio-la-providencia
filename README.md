# Liceo Agrícola y Forestal Suizo La Providencia
### Sitio Web Institucional — Prototipo Visual v1.0

> **Etapa actual:** Prototipo visual navegable (sin backend)  
> **Stack:** Angular 21 + Tailwind CSS 4 + Mock Data  
> **Estado:** En revisión visual — pendiente aprobación antes de avanzar al backend

---

## Descripción

Prototipo visual navegable del nuevo sitio web institucional del **Liceo Agrícola y Forestal Suizo La Providencia**, ubicado en Traiguén, La Araucanía, Chile.

El diseño sigue un estilo **elegante, sobrio e institucional**, inspirado en colegios premium británicos/europeos (Cheam School, Port Regis), adaptado a la identidad rural, agrícola y forestal del establecimiento.

---

## Cómo ejecutar localmente

```bash
# 1. Entrar al directorio
cd colegio-la-providencia

# 2. Instalar dependencias (solo la primera vez)
npm install

# 3. Levantar servidor de desarrollo
ng serve

# 4. Abrir en el navegador
# http://localhost:4200
```

---

## Páginas disponibles

| Ruta | Descripción |
|------|-------------|
| `/` | Home principal |
| `/nosotros` | Historia, misión, visión y equipo directivo |
| `/especialidades` | Listado de especialidades técnicas |
| `/especialidades/tecnico-agropecuario` | Detalle Técnico Agropecuario |
| `/especialidades/tecnico-forestal` | Detalle Técnico Forestal |
| `/vida-estudiantil` | Actividades, talleres e internado |
| `/noticias` | Listado de noticias (con filtro por categoría) |
| `/noticias/:slug` | Detalle de noticia individual |
| `/documentos` | Reglamentos, protocolos, planes y formularios |
| `/galeria` | Galería fotográfica con lightbox y filtros |
| `/contacto` | Formulario de contacto e información |

---

## Estructura del proyecto

```
src/
├── app/
│   ├── core/
│   │   └── models/          # Interfaces TypeScript
│   ├── data/
│   │   └── mock/            # Datos simulados realistas
│   ├── shared/
│   │   └── components/      # Navbar, Footer, Breadcrumb, SectionHeader
│   └── features/            # Una carpeta por página
│       ├── home/
│       ├── nosotros/
│       ├── especialidades/
│       │   └── especialidad-detail/
│       ├── vida-estudiantil/
│       ├── noticias/
│       │   └── noticia-detail/
│       ├── documentos/
│       ├── galeria/
│       └── contacto/
└── styles.css               # Design system global + Tailwind
```

---

## Archivos de documentación

| Archivo | Contenido |
|---------|-----------|
| `README.md` | Este archivo — instrucciones y estructura |
| `DESIGN_SYSTEM.md` | Paleta de colores, tipografía, tokens |
| `PROTOTYPE_PLAN.md` | Plan de fases y decisiones de diseño |
| `COMPONENTS.md` | Catálogo de componentes creados |
| `ROADMAP.md` | Fases del proyecto: visual → backend → producción |

---

## Próximos pasos

1. **Revisión visual** — El cliente revisa y aprueba el diseño
2. **Ajustes de diseño** — Iteraciones según feedback
3. **Backend** — FastAPI + PostgreSQL (solo tras aprobación visual)
4. **Integración** — Angular consume la API real
5. **Deploy** — Producción

---

*Prototipo desarrollado con Angular 21 + Tailwind CSS 4. Sin backend.*
