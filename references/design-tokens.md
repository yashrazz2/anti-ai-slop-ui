# Design Tokens, Multi-Palette Diversity & Responsive Rules

## 1. 60-30-10 Color Balance
- **60% Primary Canvas (`--bg-canvas`):** Clean neutral background.
- **30% Surface & Structure (`--bg-surface`, `--bg-subtle`):** Cards, sidebars, panels, and borders.
- **10% Intentional Accent (`--accent-primary`):** Reserved for primary CTAs, active indicators, and focus rings.

## 2. Domain-Matched Palette Presets (Avoid Single-Theme Lock-In)
Never default to pure `#000000` or the same Obsidian palette for every project. Pick a Light or Dark palette that matches the actual domain:

### Light Presets
| Preset | Canvas (`60%`) | Surface (`30%`) | Accent (`10%`) | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Warm Washi Paper** | `#F8F8F6` | `#FFFFFF` | `#B91C1C` | Editorial, portfolios, education, publishing |
| **Industrial Slate** | `#F1F5F9` | `#FFFFFF` | `#0F766E` | SaaS admin panels, analytics, B2B tools |
| **Forest & Sand** | `#F6F4EF` | `#FFFDF9` | `#166534` | Handmade goods, wellness, sustainability |

### Dark Presets (Beyond Plain Black/Obsidian)
| Preset | Canvas (`60%`) | Surface (`30%`) | Accent (`10%`) | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Sumi Ink & Vermilion** | `#141312` | `#1E1C1A` | `#C24E3D` | Cultural apps, reading tools, creative studios |
| **Deep Forest Charcoal** | `#0F1613` | `#17221D` | `#34D399` | Climate tech, finance, developer utilities |
| **Midnight Navy & Brass** | `#0F172A` | `#1E293B` | `#D97706` | Hardware/telemetry dashboards, engineering docs |
| **Graphite & Cobalt** | `#16181D` | `#20232B` | `#3B82F6` | Productivity tools, code sandboxes, APIs |

## 3. Mandatory Mobile, Tablet & Desktop Breakpoints
Every stylesheet must explicitly handle all three screen tiers with zero horizontal overflow:
- **Mobile (`320px–480px`):** Single-column stacking (`grid-template-columns: 1fr`), collapsible nav drawer, `>= 16px` form inputs, `>= 44x44px` tap targets.
- **Tablet (`768px–1024px`):** 2-column grid transitions (`@media (min-width: 768px)`), balanced padding, readable `60ch–70ch` line lengths, and touch-friendly spacing.
- **Desktop (`1280px+`):** Full multi-column/sidebar layouts (`@media (min-width: 1024px)` / `1280px`) with bounded `max-width` containers (`1200px–1320px`) so content never stretches edge-to-edge on ultrawide monitors.

## 4. Typography & Motion
- **Fluid Headings:** Use `clamp()` for `h1` and `h2`.
- **Body Readability:** `16px` (`1rem`) minimum body text, `1.5`–`1.65` line-height.
- **Reduced Motion:** Animate only `transform` and `opacity`, wrapped with `@media (prefers-reduced-motion: reduce)`.