# Component, Form, Navigation & State Contract

Every interactive element, form, table, and data view must work end-to-end across keyboard, mobile, tablet, and desktop.

## 1. Six Mandatory Button States
- **`default`:** `>= 4.5:1` contrast, `min-height: 44px` on mobile, `cursor: pointer`, real `<button type="button">` or `<a href>` (never `<div onclick>`).
- **`:hover`:** Subtle background or border shift (`--accent-hover`), never jarring scale jumps.
- **`:active`:** Subtle press feedback (`transform: translateY(1px)`).
- **`:focus-visible`:** High-contrast `2px solid var(--accent-primary)` outline with `outline-offset: 2px`.
- **`:disabled`:** Reduced opacity (`0.55`), `cursor: not-allowed`, `pointer-events: none`.
- **`[data-loading="true"]`:** Lock double-submits, show an inline SVG spinner, and preserve button width.

## 2. Form UX, Labels & Validation
- **Explicit Labels:** Pair every `<input>`, `<select>`, and `<textarea>` with a visible `<label for="...">` (never placeholder-only).
- **Semantic Input Types:** Use `type="email"`, `type="tel"`, `type="password"`, and `autocomplete` attributes.
- **Inline Errors Only:** Never use `alert()`, `confirm()`, or `prompt()`. Render accessible error text (`role="alert"`) directly below the invalid field.
- **Mobile Input Floor:** Set `font-size: 1rem` (`16px`) minimum on all form fields to prevent iOS Safari auto-zoom.

## 3. Navigation, Theme Persistence & Tables
- **Zero Dead Links:** Every `<a>` in navbars and footers must point to a real route or section ID (no `href="#"`), and sticky headers must set `scroll-margin-top` on target sections.
- **Working Mobile Drawer:** Toggle `aria-expanded`, support `Escape` key and backdrop close, and prevent background scroll when open.
- **Theme Persistence:** Apply saved `[data-theme]` from `localStorage` cleanly so dark/light mode never flashes white on reload.
- **Responsive Tables & Long Text:** Wrap tables in an `overflow-x: auto` container and set `min-width: 0; overflow-wrap: anywhere;` on flex/grid children so URLs and emails never break mobile layouts.
- **4-State Data Views:** Every API-driven view must handle `loading`, `empty`, `error` (with retry), and `success` states, plus a clean `404` page.