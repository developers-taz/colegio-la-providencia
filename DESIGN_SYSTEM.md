# Design System — La Providencia

> Sistema de diseño del prototipo visual v1.0  
> Todas las decisiones de diseño deben documentarse aquí antes de implementarse.

---

## Filosofía de diseño

**Premium rural institucional.** El sitio debe transmitir:
- Seriedad y confianza institucional (como un colegio europeo de tradición)
- Conexión con la naturaleza, el campo y el bosque del sur de Chile
- Modernidad técnica y proyección al futuro
- Identidad local: araucana, rural, comunitaria

**Referentes visuales:**
- Cheam School (UK) — estructura limpia, fotografía grande, serif elegante
- Port Regis School (UK) — paleta natural, espacio en blanco, sobriedad
- Adaptado con identidad chilena rural (verde bosque, tierra, madera)

---

## Paleta de colores

### Verde (identidad primaria)
```
--clr-green-950: #0f2009  →  Fondos oscuros, footer
--clr-green-900: #1a3309  →  Hero overlays, footer principal
--clr-green-800: #2d5016  →  Color institucional primario, botones, navbar
--clr-green-700: #3d6b1e  →  Hover de botones
--clr-green-600: #4a7c2f  →  Acentos verdes, bordes
--clr-green-500: #5d9640  →  Íconos, links activos
--clr-green-200: #b8d9a0  →  Bordes suaves, chips
--clr-green-100: #dcefd0  →  Fondos de secciones verdes
--clr-green-50:  #f0f7eb  →  Fondos de cards y secciones
```

### Oro (acento institucional)
```
--clr-gold-700: #8a6c1a  →  Hover de acentos dorados
--clr-gold-600: #a07d1f  →  Eyebrow text hover
--clr-gold-500: #c9a84c  →  Color acento principal, gold-rule, botón CTA
--clr-gold-400: #d4b86a  →  Texto acento en fondos oscuros
--clr-gold-300: #e0cc8e  →  Variantes suaves
--clr-gold-100: #f7f0d8  →  Fondos dorados muy suaves
```

### Piedra (grises elegantes)
```
--clr-stone-900: #1c1917  →  Texto principal
--clr-stone-800: #292524  →  Texto secundario oscuro
--clr-stone-700: #44403c  →  Texto body
--clr-stone-600: #57534e  →  Texto descripción, párrafos
--clr-stone-400: #a8a29e  →  Texto placeholder, fechas
--clr-stone-200: #e7e5e4  →  Bordes de tablas y cards
--clr-stone-100: #f5f5f4  →  Fondos de secciones alternadas
--clr-stone-50:  #fafaf9  →  Fondos de secciones muy claros
```

---

## Tipografía

### Familia principal — Playfair Display
```
font-family: 'Playfair Display', Georgia, serif
Uso: Headings H1–H3, nombre del logo, citaciones institucionales
Pesos: 400 (normal), 500, 600, 700
Estilos: normal + italic
```

### Familia de acento — Cormorant Garamond
```
font-family: 'Cormorant Garamond', Georgia, serif
Uso: Citas, misión/visión, texto de énfasis editorial
Pesos: 300, 400
Estilos: normal + italic
```

### Familia funcional — Inter
```
font-family: 'Inter', system-ui, sans-serif
Uso: Botones, labels, eyebrow text, body text, navegación, tablas
Pesos: 300, 400, 500, 600
```

### Escala tipográfica
```
Eyebrow:     0.68–0.72rem, uppercase, letter-spacing 0.20em, Inter 600
H1 Hero:     clamp(2.4rem, 5.5vw, 4.5rem), Playfair 600
H1 Interno:  clamp(2rem, 4vw, 3rem), Playfair 600
H2 Sección:  clamp(1.7rem, 3vw, 2.5rem), Playfair 500
H3 Card:     0.95–1.1rem, Playfair 600
Body:        0.9–1rem, Inter 400, line-height 1.75–1.85
Caption:     0.72–0.82rem, Inter 400
Button:      0.78–0.8rem, Inter 600, uppercase, letter-spacing 0.08em
```

---

## Espaciado y layout

```
Max width:       1280px (max-w-7xl)
Padding lateral: 1.5rem (px-6) en todas las secciones
Section padding: 5rem top/bottom (--section-py)
Section-sm:      3rem top/bottom
Gap de grids:    1.5rem (gap-6) estándar
```

---

## Componentes de diseño

### Gold Rule
```css
display: block; width: 3rem; height: 2px;
background: var(--clr-gold-500); margin-bottom: 1.5rem;
```
Uso: Siempre antes del H2 de sección, como separador elegante.

### Eyebrow
```css
font-size: 0.68rem; font-weight: 600; letter-spacing: 0.22em;
text-transform: uppercase; color: var(--clr-gold-600);
```
Uso: Siempre antes del gold-rule y el H2. Ej: "Quiénes somos", "Formación Técnica".

### Card Lift
```css
transition: transform 0.3s ease, box-shadow 0.3s ease;
&:hover { transform: translateY(-5px); box-shadow: 0 24px 48px rgba(0,0,0,0.13); }
```

### Overlay Dark (hero)
```css
background: linear-gradient(to bottom,
  rgba(10,22,5,0.4) 0%, rgba(10,22,5,0.7) 55%, rgba(10,22,5,0.88) 100%
);
```

---

## Sistema de botones

| Clase | Fondo | Texto | Uso |
|-------|-------|-------|-----|
| `.btn.btn-primary` | Verde 800 | Blanco | CTA principal en fondos claros |
| `.btn.btn-gold` | Dorado 500 | Piedra 900 | CTA principal en fondos oscuros |
| `.btn.btn-outline-white` | Transparente | Blanco | Secundario en fondos oscuros |
| `.btn.btn-outline-green` | Transparente | Verde 800 | Secundario en fondos claros |

Todos los botones: `font-size: 0.8rem`, `font-weight: 600`, `letter-spacing: 0.1em`, `text-transform: uppercase`, `border: 2px solid`.

---

## Imagen y fotografía

**Estilo fotográfico:** Imágenes amplias, naturales, con personas en contexto de trabajo/estudio agrícola/forestal. Fotografías del sur de Chile o similares.

**Tratamiento:** Siempre con overlay oscuro cuando hay texto encima. `object-fit: cover`, `object-position` ajustado para composición.

**Fuente (prototipo):** Unsplash — categorías: agriculture, forest, rural, students, chile.

---

*Última actualización: 2024-06. Versión 1.0 — Prototipo visual.*
