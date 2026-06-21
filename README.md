# Alex Rivera — Portfolio

A multi-page personal portfolio website built to strict **HTML5 semantic** and **WCAG 2.2 AA** standards, targeting a perfect Lighthouse score across Accessibility, SEO, and Best Practices.

---

## Pages

| File | Route | Purpose |
|---|---|---|
| `index.html` | `/` | Home — hero, stats, featured work, testimonial |
| `about.html` | `/about` | Bio, skills grid, career timeline |
| `work.html` | `/work` | Filterable full project list |
| `contact.html` | `/contact` | Accessible contact form + service info |
| `styles.css` | — | Design system + all component styles |
| `main.js` | — | Mobile nav, form validation, project filter |

---

## Getting Started

No build step required. Open any `.html` file directly in a browser, or serve the folder locally:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

---

## Accessibility Features

This site is built accessibility-first, not accessibility-bolted-on.

**Skip navigation** — a visually hidden skip link appears on `:focus` and jumps to `#main-content`, letting keyboard users bypass the header on every page.

**Semantic landmarks** — every page uses the full ARIA landmark hierarchy:

```
<header role="banner">
  <nav aria-label="Primary navigation">
<main id="main-content" tabindex="-1">
  <section aria-labelledby="…">
  <aside aria-labelledby="…">
  <article aria-labelledby="…">
<footer role="contentinfo">
  <nav aria-label="Footer navigation">
```

**ARIA attributes in use:**

| Attribute | Where |
|---|---|
| `aria-current="page"` | Active nav link |
| `aria-expanded` / `aria-controls` | Mobile nav toggle |
| `aria-pressed` | Filter buttons |
| `aria-required` / `aria-invalid` | Form inputs |
| `aria-describedby` | Inputs → hint + error spans |
| `aria-live="polite"` | Filter result count, form status |
| `aria-live="assertive"` | Inline field errors |
| `role="alert"` | Error message spans |
| `role="status"` | Form submission status |
| `aria-label` | Icon links, external links, decorative SVGs |
| `aria-hidden="true"` | Decorative elements |

**Forms** — all inputs have explicit `<label for="…">` associations, never implicit wrapping alone. Radio buttons use `<fieldset>/<legend>`. Every error message is wired to its input via `aria-describedby`, announced immediately via `role="alert"`, and cleared on correction. Form status receives programmatic focus on submit.

**Keyboard navigation** — full tab order follows DOM source order throughout. The mobile nav closes on `Escape` and returns focus to the toggle. Focus rings are always visible via `:focus-visible` with a 2px copper outline.

**Motion** — all animations and transitions are suppressed via `@media (prefers-reduced-motion: reduce)`.

**Colour contrast** — body text `#f0ece5` on `#0e0d0c` achieves approximately 16:1. The copper accent `#c47a3a` is used only on large text and non-text indicators where AA thresholds apply.

**External links** — all `target="_blank"` links include `rel="noopener noreferrer"` and `aria-label="… (opens in new tab)"`.

---

## SEO

Each page has a unique, descriptive:

- `<title>` tag
- `<meta name="description">`
- `<link rel="canonical">`
- `<meta name="robots" content="index, follow">`

Open Graph and Twitter Card tags are present on every page. The homepage includes a `<script type="application/ld+json">` block with `Person` schema markup.

---

## Design System

All design decisions live in CSS custom properties at the top of `styles.css`:

```css
:root {
  /* Colours */
  --clr-bg:      #0e0d0c;   /* near-black ink */
  --clr-fg:      #f0ece5;   /* warm white */
  --clr-accent:  #c47a3a;   /* copper */
  --clr-muted:   #7a7268;
  --clr-surface: #161410;
  --clr-border:  #2a2620;

  /* Type */
  --font-display: 'DM Serif Display', Georgia, serif;
  --font-body:    'DM Sans', system-ui, sans-serif;
  --font-mono:    'DM Mono', 'Courier New', monospace;
}
```

Swap these four colour variables to re-theme the entire site instantly.

---

## Browser Support

Targets all evergreen browsers (Chrome, Firefox, Safari, Edge). Uses:

- CSS custom properties
- CSS Grid and Flexbox
- `color-mix()` (with graceful degradation)
- `backdrop-filter` (with graceful degradation)
- `clamp()` for fluid type

No polyfills required.

---

## Customising

**To use this as your own portfolio:**

1. Find and replace all instances of `Alex Rivera` and `alexrivera` with your name and handle.
2. Update `<meta name="description">`, `og:` tags, and the JSON-LD block on `index.html`.
3. Edit the projects in `work.html` — each `<li>` is self-contained and can be duplicated or removed.
4. Update `href="mailto:hello@alexrivera.dev"` in `contact.html` with your email.
5. Point the form's `submit` handler in `main.js` to your preferred back-end (Formspree, Resend, Netlify Forms, etc.).
6. Replace the `<link rel="canonical">` URLs on each page with your actual domain.

---

## Lighthouse Targets

| Category | Target |
|---|---|
| Performance | 95+ |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |

To verify, open Chrome DevTools → Lighthouse → run on each page.

---

## License

MIT — free to use, adapt, and ship.
