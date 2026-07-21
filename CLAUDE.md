# SurCode — Landing page

Sitio estático (Astro 5 + Tailwind 3). Estética oscura/navy inspirada en ServiceNow, con acentos verdes (`#62d84e`).

## ⛔ Reglas estrictas de contenido (NO romper nunca)

### 1. Prohibidos los badges/píldoras de urgencia con fechas

**JAMÁS** poner en NINGUNA parte del sitio "píldoras" o badges de alerta tipo
contador/urgencia con texto en mayúsculas como:

> 🟡 **NUEVA LEY · VIGENCIA 1 DIC 2026**

Es decir, evitar el patrón de:
- píldora pequeña (rounded-full) con borde/fondo ámbar (`amber-*`) o rojo de alerta,
- texto en `uppercase`, `tracking-widest`, estilo eyebrow,
- con leyendas de "NUEVA LEY", "VIGENCIA", "ÚLTIMOS DÍAS", fechas límite o similares,
- y/o un puntito que parpadea (`animate-pulse` / `animate-ping`).

Este tipo de elemento se ve "publicitario/alarmista" y **no va** en este sitio.
El plazo de la ley se comunica de forma sobria dentro del contador, no como badge.

Si necesitas un "eyebrow" sobre un título, usa texto simple SIN fondo de píldora
ni colores de alerta: verde (`text-[#62d84e] uppercase tracking-widest`) o gris
sobrio (`text-slate-400`), según el contexto. El del Hero va en gris.

## Notas del proyecto

- Acento de marca: verde `#62d84e` (variantes `#84ef67`, `#3aab2b`, borde `#2f7d1f`).
- Tipografía display: Poppins (`.font-sn`).
- Build: `npx astro build`.
