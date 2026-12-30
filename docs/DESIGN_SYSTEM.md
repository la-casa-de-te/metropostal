# Design system

The **metrolog** aesthetic is **Dark Cyber-Romantic Illustration**: an overcast, melancholic oil-and-ink painterly style fusing weathered medieval-baroque machinery with faint celestial/geometric linework over a desaturated slate, tarnished bronze, and sickly ochre palette.

---

## Style Guide for AI & Design Agents

### 1. Style Summary

- **Medium & Finish:** Digital painterly illustration with visible fine ink linework, cross-hatching, and weathered oil textures. Matte, dusty finish with zero glossy or neon plastic sheen.
- **Atmosphere & Lighting:** Heavy overcast twilight diffused by low mist. Lighting is directional and cool from the sky, edged with faint, warm tarnished-gold rim highlights on architecture and armor.
- **Motifs:** Clockwork/exposed-cable cybernetics, gothic-industrial monoliths, tattered flowing cloth, and ultra-thin translucent astrolabe/geometric diagram overlays in the sky.
- **Mood:** Stoic, atmospheric, archaic, and philosophical—evoking *Faustian* alchemy and *Vampire Hunter D* dark romanticism without crossing into horror gore or neon cyberpunk.

### 2. Color Palette

| Role | Name | Hex Code | Usage |
| --- | --- | --- | --- |
| **Background / Sky** | Deep Storm Slate | `#242C30` | Primary shadows, storm clouds, deep UI backgrounds |
| **Atmosphere / Midtone** | Overcast Mist Gray | `#4E5A5E` | Fog layers, secondary cards, sky gradients |
| **Primary Accent** | Tarnished Bronze | `#7A6345` | Mechanical joints, armor trim, borders, icons |
| **Highlight Accent** | Pale Ochre Gold | `#B8A27A` | Celestial linework, subtle glows, active states, headings |
| **Ground / Terrain** | Desaturated Moss | `#5C5E44` | Muted earth tones, secondary muted accents |
| **Primary Text / Ink** | Ash Parchment | `#D4CFC3` | High-contrast readable body text, crescent moon highlights |

### 3. Do's & Don'ts

- **Do:** Use fine antique ink hatching, weathered metallic patina, atmospheric fog, and thin geometric/astrolabe overlays (`#B8A27A` at low opacity).
- **Don't:** Use pure blacks (`#000000`), oversaturated neon colors, bright white backgrounds, clean modern flat vectors, or gritty gore.

### 4. Prompting Token Template

> `dark cyber-romantic painterly illustration, fine antique ink linework and cross-hatching, weathered medieval-industrial metal and tarnished bronze, thin translucent astrolabe geometry overlaid in an overcast storm sky, desaturated slate gray and pale ochre palette, diffused twilight mist, stoic melancholic mood, matte texture --no neon, glossy, vibrant colors, cartoonish, pure black`

---

This style guide establishes a cohesive, reproducible visual language for **metrolog**. By giving other agents exact hex values, texture cues, and strict negative constraints, future blog banners, UI elements, and article illustrations will stay tightly unified around the philosophical, weathered elegance of your hero image.

## Current Tailwind implementation

Use Tailwind 4 utilities for layout and spacing. The homepage section heading
uses `flex items-center justify-between` to align its title and link.

| Role | Utility | Value |
| --- | --- | --- |
| Background | `bg-ink` | #0e1317 dark, #f5eee0 light |
| Links and ornaments | `text-gold` | #e2bf85 dark, #75501f light |
| Headings | `text-ivory` | #faf0da dark, #2e2423 light |
| Display type | `font-display` | Avenir Next with sans-serif fallbacks |
| Navigation | `font-caps` | System sans-serif with uppercase letter spacing |

Keep token values in `src/styles/global.css` and expose them through
`@theme inline` in `src/styles/tailwind.css`. Preflight is omitted to preserve
existing element styles. The layer order is theme, base, components, utilities.
Keep element defaults in `@layer base` so utilities can override them.
Unlayered page and component selectors still take precedence over utilities.

Use Trebuchet MS with a system sans-serif fallback for blog post prose. Use the
system sans-serif for other body copy. Keep prose within the 44rem page column
and use the wider 62rem entries layout for the homepage list.

In dark mode, the homepage, blog index and React Apps index pair deep teal (#193C40) with aubergine cards
(#493449, #563D51 on hover or focus). Use amber metadata (#DEB271), peach
headings (#E3BC9F) and rose parchment text (#CFBBB5). Keep Metromental’s
Neuton bold card titles and Lato body text. The blog and React Apps indexes use a 64.5rem
maximum width.

## Palette scope

Use the illustration palette for artwork. The homepage inscription keeps its
dark backdrop and light lettering in both themes. The shared UI tokens on
`:root` govern article pages, About, the to-do list and the 404 page.
`data-theme="light"` on the document root selects the light palette. Pages
containing `.entry-list` override the background, accent, heading and text tokens
on `body` and define `--card` and `--card-active`. Light listings pair a pale sage
background (#EDF0E9) with rose cards (#ECE0E3, #E4D3DA on hover or focus).
Use these variables when styling cards so hover and keyboard focus stay in sync.
