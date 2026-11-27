# Rohan.Zes Design System

This is the active design reference for the multi-page static portfolio. Keep the established page structure and interactions; extend the system without turning additions into a homepage redesign.

## Identity

Obsidian Luxe is the default dark theme. Porcelain Luxe is a complete light theme. Hyper Red is the signature accent and appears selectively, especially in project discovery and case-study details.

## Palette

| Role | Dark | Light |
| --- | --- | --- |
| Background | `#000000` | `#F5F4F0` |
| Primary text | `#F5F5F2` | `#171717` |
| Secondary text | `#858585` | `#67645F` (contrast-safe variant of the brand grey) |
| Silver | `#C0C0C0` | `#333333` |
| Surface | `#101010` | `#ECEAE4` |
| Card surface | `#171717` | `#FFFFFF` |
| Border | `#292929` | `#DEDCD5` |
| Divider | `#3A3A3A` | `#D5D2CA` |
| Accent | `#FF3B30` | `#D12720` for small text |

Core variables are declared in `assets/css/site.css`. Components should use those variables instead of introducing unrelated colors.

## Typography

- Instrument Serif: display headings, project names and editorial emphasis.
- Inter: body copy, navigation, buttons and forms.
- JetBrains Mono: technical labels, metadata and terminal content.
- The fonts are self-hosted as WOFF2 and declared with `font-display: swap`.

## Layout and interaction

- Keep the existing fluid container and responsive breakpoints.
- Maintain visible keyboard focus, semantic controls, descriptive labels and reduced-motion support.
- Use red for selective project labels, active project filters and interaction emphasis.
- Keep project content sourced from `src/content.mjs`; do not copy project facts into separate route implementations.
- Every emitted route must have a matching canonical URL, sitemap URL and working internal links.

## Motion

Use transforms and opacity for restrained reveals and transitions. The reduced-motion preference removes nonessential movement. The first-visit loader only appears on the home page and exits on the real `load` event, with a bounded failsafe.
