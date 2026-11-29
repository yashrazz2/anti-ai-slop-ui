# anti-ai-slop-ui

An all-in-one AI agent skill and deterministic scanner that stops AI "vibe coding" tools from generating generic slop websites—banning desperate buzzword hero copy, purple gradients, single-theme lock-in, jagged SVGs, emoji chrome, dead `href="#"` links, dummy toggles, fake reviews, and broken mobile/tablet layouts.

## Install

    npx skills add yashrazz2/anti-ai-slop-ui

Or copy `SKILL.md`, `references/`, `assets/`, and `scripts/` into your local `.claude/skills/anti-ai-slop-ui/` directory.

## Default Vibe Coding vs. `anti-ai-slop-ui`

| Area | Default AI Slop | With `anti-ai-slop-ui` |
| :--- | :--- | :--- |
| **Hero & Copy** | *"Revolutionize / Unleash / Supercharge"* hype + `"Document"` titles | Concrete, plain-English value + real titles & SVG favicons |
| **Color & Theme** | Purple gradients or repeating pure black every time | 60-30-10 domain-fit Light/Dark presets + full semantic status tokens |
| **Icons & Media** | Emoji chrome (`🚀`, `✨`), jagged SVGs & unreadable photo text | Smooth `A`/`C` SVGs, verified icon sets, dark photo scrims & `alt` tags |
| **Nav & Controls** | Dead `href="#"` links, dummy toggles & `<div onclick>` | Working drawers, persisted themes, real `<button>`/`<a>` & `<label>` forms |
| **States & Mobile** | Fake reviews, `alert()`, horizontal overflow & missing `@media` | 6 button states, 4-state UI, `320px`/`768px`/`1280px` breakpoints & `min-width: 0` |

## Run the Slop Scanner

    node scripts/check-slop.mjs ./public

## Structure

    anti-ai-slop-ui/
    ├── SKILL.md
    ├── README.md
    ├── LICENSE
    ├── .gitignore
    ├── assets/
    │   └── variables-starter.css
    ├── references/
    │   ├── banned-patterns.md
    │   ├── component-states.md
    │   └── design-tokens.md
    └── scripts/
        └── check-slop.mjs

## License

MIT — built by [@yashrazz.dev](https://yashrazz-dev.web.app)