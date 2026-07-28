# Components — La Providencia

> Catálogo de todos los componentes del prototipo v1.0

---

## Componentes compartidos (`shared/components/`)

### NavbarComponent
**Ruta:** `shared/components/navbar/`  
**Selector:** `<app-navbar>`

Navbar fija con comportamiento dinámico:
- Transparente sobre el hero (con topbar informativa)
- Sólida blanca con sombra al hacer scroll (> 60px)
- Dropdown hover para items con hijos (Nosotros, Especialidades)
- Menú hamburguesa responsive con acordeón para submenús
- Botón CTA "Postula 2025" en escritorio

**Inputs:** ninguno  
**Signals:** `scrolled`, `mobileOpen`, `activeDropdown`

---

### FooterComponent
**Ruta:** `shared/components/footer/`  
**Selector:** `<app-footer>`

Footer institucional de 4 columnas:
- Identidad + redes sociales
- Navegación principal
- Especialidades + Internado
- Datos de contacto completos

Barra inferior con copyright.

---

### BreadcrumbComponent
**Ruta:** `shared/components/breadcrumb/`  
**Selector:** `<app-breadcrumb>`

Breadcrumb de navegación contextual. Se ubica justo debajo del hero interno de cada página.

**Inputs:**
```typescript
@Input() items: BreadcrumbItem[] = [];
// BreadcrumbItem = { label: string; path?: string }
```

**Uso:**
```html
<app-breadcrumb [items]="[{label:'Noticias', path:'/noticias'}, {label:'Título de la noticia'}]" />
```

---

### SectionHeaderComponent
**Ruta:** `shared/components/section-header/`  
**Selector:** `<app-section-header>`

Cabecera reutilizable de sección con eyebrow + gold rule + H2 + subtítulo opcional.

**Inputs:**
```typescript
@Input() eyebrow = '';
@Input() title = '';
@Input() subtitle = '';
@Input() centered = false;
```

---

## Páginas (`features/`)

### HomeComponent
**Ruta:** `features/home/`  
**Path Angular:** `/`

La página de mayor complejidad. Contiene:
- `HeroSection` — Full-screen con overlay, frase, 2 CTAs
- `StatsStrip` — 4 estadísticas en franja verde
- `PresentacionSection` — Texto + imagen + tarjeta flotante "66 años"
- `EspecialidadesSection` — 2 cards grandes con imagen de fondo
- `ValoresSection` — 4 pilares en cards con borde dorado
- `VidaEstudiantilSection` — Imagen lateral con texto superpuesto
- `InternadoSection` — Texto + checklist + imagen
- `NoticiasSection` — 3 cards con filtro (últimas noticias)
- `ContactoRapidoSection` — Franja verde con CTAs

**Datos usados:** `NOTICIAS_MOCK` (3), `ESPECIALIDADES_MOCK` (2)

---

### NosotrosComponent
**Path:** `/nosotros`

- Hero interno 420px
- Misión/Visión (bloques con borde lateral de color)
- Timeline histórico (6 hitos: 1958–2024)
- Grid 4 directivos con foto circular

**Datos:** hardcoded en el componente (equipo, hitos)

---

### EspecialidadesComponent
**Path:** `/especialidades`

Listado de las 2 especialidades con layout alternado (imagen izquierda/derecha).

---

### EspecialidadDetailComponent
**Path:** `/especialidades/:slug`

Página de detalle con:
- Layout 2/3 contenido + 1/3 sidebar
- Plan de estudios numerado con horas
- Salidas laborales con checkmarks
- Info card (título, duración, modalidad)

**Parámetro:** `slug` (ej: `tecnico-agropecuario`)

---

### VidaEstudiantilComponent
**Path:** `/vida-estudiantil`

- Grid 3 columnas × 2 filas de actividades con imagen
- Sección internado con 4 estadísticas

---

### NoticiasComponent
**Path:** `/noticias`

- Filtro por categoría (5 botones tipo toggle)
- Grid 3 columnas responsive
- Señal `featured` con badge "Destacada"

---

### NoticiaDetailComponent
**Path:** `/noticias/:slug`

- Hero con imagen de la noticia
- Layout: 2/3 artículo + 1/3 sidebar con 2 noticias relacionadas
- Contenido con párrafos del campo `contenido`
- Botones de compartir (Facebook, WhatsApp)

---

### DocumentosComponent
**Path:** `/documentos`

- Filtro por categoría
- Tabla responsive con icono de tipo, nombre, categoría, fecha, tamaño y botón de descarga

---

### GaleriaComponent
**Path:** `/galeria`

- Filtro por categoría (7 opciones)
- Grid masonry-like: cada 7mo ítem ocupa 2×2
- Lightbox modal con nombre y descripción

---

### ContactoComponent
**Path:** `/contacto`

- Layout 3/5 formulario + 2/5 info lateral
- Formulario: nombre, email, teléfono, asunto (select), mensaje
- Estado `enviado` con feedback visual (signal)
- Info: dirección, teléfonos, email, horario
- Mapa embed de Google Maps (Traiguén)

---

## Patrones de CSS reutilizables

| Clase CSS | Descripción |
|-----------|-------------|
| `.btn` | Base de botones |
| `.btn-primary` | Verde 800, texto blanco |
| `.btn-gold` | Dorado 500, texto oscuro |
| `.btn-outline-white` | Transparente, borde blanco |
| `.btn-outline-green` | Transparente, borde verde |
| `.eyebrow` | Label superior de sección |
| `.gold-rule` | Línea dorada decorativa 3rem |
| `.heading-display` | H1 hero (Playfair 600) |
| `.heading-section` | H2 sección (Playfair 500) |
| `.section` | Padding vertical 5rem |
| `.section-sm` | Padding vertical 3rem |
| `.card-lift` | Hover: translateY(-5px) + sombra |
| `.overlay-dark` | Overlay gradiente oscuro (hero) |
| `.overlay-side` | Overlay gradiente lateral |
| `.img-cover` | object-fit: cover; w/h: 100% |
| `.tag` | Badge de categoría (verde suave) |
| `.nav-link` | Link de navegación con underline animado |

---

*Catálogo actualizado al finalizar el prototipo v1.0*
