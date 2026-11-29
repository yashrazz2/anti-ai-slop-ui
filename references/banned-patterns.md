# Banned AI Slop & Vibe-Coding Patterns

Reject and replace every pattern below when generating or auditing UI code:

## 1. Desperate Hero Copy & Fake Hype
- **Buzzword Hero Titles:** Never open with *"Revolutionize Your Workflow"*, *"Unleash Next-Gen AI"*, *"Supercharge Your Productivity 10x"*, *"Elevate Your Digital Presence"*, or *"Seamlessly Transform..."*. State the real function plainly.
- **Robotic Filler Verbs:** Ban *"empower"*, *"leverage"*, *"harness"*, *"redefine"*, *"cutting-edge"*, *"game-changer"*, and *"holistic"*.
- **Fake Trust Strips & Desperate CTAs:** Never add *"Trusted by 10,000+ teams"* with placeholder logos, or *"Get Started Free"* / *"Book a Demo"* buttons on simple portfolios or personal tools.
- **Default Titles & Missing Meta:** Never ship `<title>Document</title>`, `"React App"`, or `"Vite App"`—always include a real title, `<meta name="description">`, and a custom SVG `<link rel="icon">`.

## 2. Visual, Typography & Layout Clichés
- **Purple/Indigo Gradients & Gradient Text:** Ban `#6366F1` -> `#A855F7` hero backgrounds, glowing purple buttons, and `bg-clip-text text-transparent` headings.
- **Glassmorphism & Glow Soup:** Avoid stacking `backdrop-filter: blur()` over floating blurred background blobs with neon `box-shadow` halos.
- **Single-Theme Lock-In:** Never repeat pure black (`#000000`) or Obsidian (`#080808`) on every dark-mode project. Pick domain-fit colors from `references/design-tokens.md`.
- **Center-Aligning Everything & Bold Spam:** Left-align multi-line body paragraphs, lists, and card descriptions; never bold half of every sentence.
- **Low Contrast & Missing Photo Scrims:** Never place muted gray text below `4.5:1` contrast, and never put white text directly over bright/busy photos without a dark gradient scrim.
- **Cookie-Cutter 3-Card Grids & Uneven Heights:** Avoid repeating identical 3-card templates; align card heights and CTA buttons cleanly in grid rows.
- **Forced `100vh` Bloat & Scroll-Hide Traps:** Never push real content off-screen with oversized hero padding or hide sections at `opacity: 0` until scroll triggers fire.

## 3. Broken Icons, Emojis & Media
- **Emoji Chrome:** Never use `🚀`, `✨`, `🔥`, `💡`, `✅` inside `<button>`, `<nav>`, feature badges, or UI headings.
- **Jagged Hand-Coded SVGs:** Never approximate curved shapes (moons, clouds, hearts, gears) with tilted straight `<line>` / `<polygon>` segments. Use verified icon sets (Lucide, Tabler, Heroicons, or verified Lottie) or smooth `24x24` SVGs with `A` / `C` curves and uniform `stroke-width`.
- **Dead or Squished Images:** Always include meaningful `alt` attributes, `object-fit: cover`, and `aspect-ratio` (or `width`/`height`) to prevent layout shift (CLS).

## 4. Dead Navigation, Fake Data & Unwired Controls
- **Dead Links & Broken Drawers:** Ban `href="#"` placeholder links, non-functional mobile hamburger buttons, and sticky headers missing `scroll-margin-top`.
- **Dummy UI Chrome:** Never render search bars, filter pills, notification bells, or theme toggles without working JavaScript (including `localStorage` persistence so themes don't flash white on reload).
- **Fake Social Proof:** Never invent testimonials (*"Sarah J., CEO at TechCorp"*), fake 5-star ratings, or made-up metrics (*"99.99% uptime"*).
- **Missing UI States & Native Popups:** Always build `loading`, `empty`, `error`, and `404` states, and never use `alert()`, `confirm()`, or `prompt()`.

## 5. Accessibility, Structure & Mobile Neglect
- **Placeholder-Only Forms & Div Buttons:** Never omit `<label for="...">`, never use `type="text"` for email/tel, and never use `<div onclick="...">` instead of `<button>`/`<a>`.
- **Inline Spaghetti & Heavy CDN Bloat:** Never scatter `style="..."` or `<script>` inside HTML, and never import massive external libraries just to style a simple page or render a few icons.
- **Mobile & Tablet Overflow:** Never skip `@media` queries for `320px–480px` and `768px–1024px`. Wrap wide tables in `overflow-x: auto`, set `min-width: 0` + `overflow-wrap: anywhere` on flex/grid children, keep inputs `>= 16px`, tap targets `>= 44x44px`, and honor `prefers-reduced-motion`.