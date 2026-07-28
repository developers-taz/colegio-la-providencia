# Prototype Plan — La Providencia

> Decisiones de planificación y diagnóstico del prototipo visual v1.0

---

## Diagnóstico del sitio actual (laprovidencia.cl)

### Fortalezas
- Tiene toda la información institucional necesaria
- Las especialidades están bien descritas
- Contactos y redes sociales presentes
- Estructura de navegación clara

### Debilidades
- Diseño visual genérico y desactualizado
- Sin identidad visual premium que refleje la calidad del establecimiento
- Carrusel anticuado como elemento principal
- Tipografía sin jerarquía clara
- Imágenes pequeñas y sin impacto
- No transmite la identidad rural y forestal del colegio
- No está adaptado a mobile moderno
- Noticias desactualizadas (última: 2022–2023)

### Oportunidad
El liceo tiene una propuesta educativa única y valiosa (especialidades técnicas, predio propio, internado, 66 años de historia) que merece un sitio web a la altura.

---

## Propuesta visual

### Concepto general
**"Premium rural institucional"** — La combinación de la elegancia sobria de un colegio europeo de tradición con la identidad auténtica del sur de Chile: bosques de araucarias, campo, tierra húmeda, madera.

### Decisiones clave de diseño
1. **Fotografías grandes y de impacto** — El primer impacto visual es una foto full-screen del paisaje rural del sur
2. **Serif elegante para headings** — Playfair Display transmite institucionalidad sin ser rígida
3. **Verde bosque como color institucional** — Conecta directamente con las especialidades y el territorio
4. **Dorado como acento** — Añade calidez y distinción sin recargarse
5. **Mucho espacio en blanco** — Premium no es sinónimo de recargado
6. **Gold rule como elemento unificador** — Una línea dorada de 3rem antes de cada H2 da coherencia visual total
7. **Eyebrow text** — Labels en mayúsculas dan estructura y sofisticación editorial

---

## Stack tecnológico elegido

| Capa | Tecnología | Razón |
|------|-----------|-------|
| Framework | Angular 21 | Standalone components, signals, lazy loading |
| Estilos | Tailwind CSS 4 | Control total del diseño, sin constraintss de Material |
| Tipografía | Google Fonts | Playfair Display + Cormorant + Inter |
| Imágenes | Unsplash (prototipo) | Alta calidad, temática correcta |
| Datos | Mock files (.ts) | Sin backend, datos realistas |
| Routing | Angular Router (lazy) | Code splitting por página |

**¿Por qué Tailwind sobre Angular Material?**  
Material Design impone su propio lenguaje visual (elevaciones, colores, formas) que es difícil de sobreescribir para lograr un estilo premium personalizado. Tailwind da control total sobre cada pixel sin opiniones estéticas.

---

## Estructura de páginas implementadas

### Home `/`
- [x] Hero full-screen con frase institucional
- [x] Stats strip (fundación, alumnos, especialidades, predio)
- [x] Bloque "Quiénes somos" con imagen
- [x] Cards de especialidades con imagen grande
- [x] Sección de 4 valores/pilares
- [x] Sección vida estudiantil (imagen lateral)
- [x] Sección internado con checklist
- [x] Últimas 3 noticias
- [x] CTA final de contacto/postulación

### Nosotros `/nosotros`
- [x] Hero interno
- [x] Misión y Visión (bloques con borde dorado/verde)
- [x] Timeline histórico (1958–2024)
- [x] Equipo directivo (cards con foto)
- [x] CTA inferior

### Especialidades `/especialidades`
- [x] Hero interno
- [x] Presentación de las 2 especialidades (alternando imagen/texto)
- [x] Detalle individual `/especialidades/:slug`
  - [x] Plan de estudios con módulos y horas
  - [x] Salidas laborales
  - [x] Info card (título, duración, modalidad)

### Vida Estudiantil `/vida-estudiantil`
- [x] Hero interno
- [x] Grid de 6 actividades (banda, folklore, deportes, etc.)
- [x] Sección internado con estadísticas

### Noticias `/noticias`
- [x] Hero interno
- [x] Filtro por categoría (botones)
- [x] Grid de cards responsive
- [x] Detalle `/noticias/:slug` con noticias relacionadas

### Documentos `/documentos`
- [x] Hero interno
- [x] Filtro por categoría
- [x] Tabla con descarga

### Galería `/galeria`
- [x] Hero interno
- [x] Filtro por categoría
- [x] Grid masonry-like
- [x] Lightbox al hacer click

### Contacto `/contacto`
- [x] Hero interno
- [x] Formulario (nombre, email, teléfono, asunto, mensaje)
- [x] Info de contacto completa
- [x] Mapa embed

---

## Datos mock implementados

| Entidad | Cantidad | Archivo |
|---------|----------|---------|
| Noticias | 6 | `noticias.mock.ts` |
| Especialidades | 2 | `especialidades.mock.ts` |
| Galería | 12 | `galeria.mock.ts` |
| Documentos | 12 | `documentos.mock.ts` |

---

## Pendiente para próximas iteraciones

- [ ] Versión imprimible de la página Contacto
- [ ] Animaciones de entrada (intersection observer)
- [ ] Modo de alto contraste / accesibilidad
- [ ] SEO meta tags por ruta
- [ ] Open Graph tags para redes sociales

---

*Documento actualizado al finalizar el prototipo v1.0 — 2024-06*
