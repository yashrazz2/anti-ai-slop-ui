# Banned AI Slop & Vibe-Coding Patterns

Reject and replace every pattern below when generating or auditing UI code:

## 1. Desperate Hero Copy, Fake Hype & Tone
- **Buzzword Hero Titles:** Never open with *"Revolutionize Your Workflow"*, *"Unleash Next-Gen AI"*, *"Supercharge Your Productivity 10x"*, *"Elevate Your Digital Presence"*, *"Unlock"*, *"Seamless"*, or *"Effortlessly"*. State the real function plainly.
- **Robotic Filler Verbs:** Ban *"empower"*, *"leverage"*, *"harness"*, *"redefine"*, *"cutting-edge"*, *"game-changer"*, and *"holistic"*.
- **Em-Dash & Exclamation Spam:** Avoid em-dash-heavy AI prose and fake exclamation-mark enthusiasm in UI text.
- **Fake Trust Strips & Desperate CTAs:** Never add *"Trusted by 10,000+ teams"* with placeholder logos, or *"Get Started Free"* / *"Book a Demo"* buttons on simple portfolios or personal tools.
- **Hardcoded Copyright Year & Default Titles:** Never hardcode `© 2024` (use `new Date().getFullYear()`), and never ship `<title>Document</title>`, `"React App"`, or `"Vite App"`—always include a real title, `<meta name="description">`, and a custom SVG `<link rel="icon">`.
- **Inconsistent Tone & Defensive Disclaimers:** Keep microcopy terminology consistent across screens and avoid clunky legal disclaimers inside UI cards.

## 2. Visual, Typography & Layout Clichés
- **Purple/Indigo Gradients & Gradient Text:** Ban `#6366F1` -> `#A855F7` hero backgrounds, glowing purple buttons, and blue-to-purple `bg-clip-text text-transparent` headlines.
- **Glow Orbs & Glassmorphism Navbars:** Avoid floating blurred orbs behind heroes and default `backdrop-filter: blur()` glassmorphism navbars/cards with neon `box-shadow` halos.
- **Single-Theme & Default Font Lock-In:** Never repeat pure black (`#000000`) or Obsidian (`#080808`) on every dark-mode project, never ignore the user's existing brand/screenshots, and never mix styling systems (inline + Tailwind + CSS modules in one file). Pick domain-fit colors and typography from `references/design-tokens.md`.
- **Card Soup, Left-Border Cards & Tinted Icon Boxes:** Never wrap every element in identical bordered boxes, left-colored-border cards, uniform soft shadows, or tinted rounded-square icon boxes above every feature card.
- **Cookie-Cutter Hero & Dashboard Clichés:** Stop repeating centered hero -> pill badge (`"New: ..."`) -> 2 CTAs -> 3 cards -> pricing -> footer, or generic *"4 stat cards + line chart + recent activity table"* dashboards with decorative fake charts.
- **Animate-Everything & Scroll-Hide Traps:** Never put fade-up on every element, hover-lift/scale on every card, or `opacity: 0` scroll triggers.
- **Center-Aligning Everything, Bold Spam & Low Contrast:** Left-align multi-line body paragraphs and card descriptions, avoid bolding half of every sentence, enforce `>= 4.5:1` contrast, and put dark gradient scrims behind text over photos.

## 3. Broken Icons, Emojis & Media
- **Emoji Chrome:** Never use `🚀`, `✨`, `🔥`, `💡`, `✅` inside `<button>`, `<nav>`, feature badges, or UI headings.
- **Jagged Hand-Coded SVGs:** Never approximate curved shapes (moons, clouds, hearts, gears) with tilted straight `<line>` / `<polygon>` segments. Use verified icon sets (Lucide, Tabler, Heroicons, or verified Lottie) or smooth `24x24` SVGs with `A` / `C` curves and uniform `stroke-width`.
- **Hotlinked Placeholder or Squished Images:** Never ship dead Unsplash/`via.placeholder.com` URLs; always include meaningful `alt` attributes, `object-fit: cover`, and `aspect-ratio` (or `width`/`height`) to prevent layout shift (CLS).

## 4. Dead Navigation, Fake Data & Unwired Controls
- **Dead Links & Broken Drawers:** Ban `href="#"` placeholder links, non-functional mobile hamburger buttons, and sticky headers missing `scroll-margin-top`.
- **Dummy UI Chrome:** Never render search bars, filter pills, notification bells, or theme toggles without working JavaScript (including `localStorage` persistence so themes don't flash white on reload).
- **Fake Social Proof:** Never invent testimonials (*"Sarah J., CEO at TechCorp"*), fake 5-star ratings, or made-up metrics (*"99.99% uptime"*).
- **Missing UI States & Native Popups:** Always build `loading`, `empty`, `error`, and `404` states, and never use `alert()`, `confirm()`, or `prompt()`.

## 5. Accessibility, Structure & Mobile Real-Device Traps
- **Div Soup & Heading Skips:** Use semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, exactly one `<h1>` per page, and never skip heading levels (`h1` -> `h3`).
- **Placeholder-Only Forms & Div Buttons:** Never omit `<label for="...">`, never use `type="text"` for email/tel, and never use `<div onclick="...">` instead of `<button>`/`<a>`.
- **Inline Spaghetti & Heavy CDN Bloat:** Never scatter `style="..."` or `<script>` inside HTML, and never import massive external libraries just to style a simple page or render a few icons.
- **Mobile Real-Device & Viewport Traps:** Never skip `@media` queries for `320px–480px` and `768px–1024px`. Use `100dvh` (not `100vh`), never hide essential actions behind hover-only states on touchscreens, respect `env(safe-area-inset-*)` on notches/bottom bars, wrap wide tables in `overflow-x: auto`, set `min-width: 0` + `overflow-wrap: anywhere` on flex/grid children, keep inputs `>= 16px`, tap targets `>= 44x44px`, handle on-screen keyboard scroll, and honor `prefers-reduced-motion`.