# Contributing to Animora (`spixcy/Animora`)

Welcome to **The Animora Community Pond**! Animora is a growing collection of cozy UI components, playful animations, interactive widgets, and handcrafted visual assets.

> **Licensing & Contribution Terms Notice**  
> This repository does not currently include a published open-source license. Contribution, ownership, and distribution terms are established by the repository owner (`spixcy`) before external code is accepted for integration into Animora. If you have questions about licensing or usage terms prior to submitting code, please open a Component Submission proposal issue first.

---

## Contribution Workflow

```text
Contributor → Fork Animora → Create Component → Test Component → Submit Pull Request → Review → Approval → Marketplace Integration
```

Only reviewed and approved submissions are integrated into the public Animora marketplace.

---

## 1. Fork & Clone the Repository

1. Fork [`https://github.com/spixcy/Animora`](https://github.com/spixcy/Animora) to your GitHub account.
2. Clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/Animora.git
   cd Animora
   ```
3. Install dependencies and verify the local dev/build workflow:
   ```bash
   npm install
   npm run dev
   ```
4. Create a descriptive branch for your creation:
   ```bash
   git checkout -b feat/my-cozy-component
   ```

---

## 2. Contribution Categories

You can contribute creations across these Animora categories:

- **UI Components** (`modules/` or `src/` integrations)
- **CSS Buttons**
- **3D Buttons** (`modules/3d buttons/`)
- **Hover Effects** (`modules/Hover ui/`)
- **Animated Text** (`modules/Animated Text/`)
- **Micro-Animations**
- **Toggle Components** (`modules/Toggle Buttons/`)
- **Loaders**
- **Widgets**
- **SVG Illustrations**
- **Backgrounds and Visual Effects**
- **Creative Tools**

---

## 3. Component Structure & Naming Conventions

### Naming Conventions
- Use lowercase `kebab-case` for new component folders and standalone asset files (e.g., `lilypad-tooltip/`, `frog-hop-button.html`).
- Prefix scoped CSS classes cleanly (for example `.animora-<component-name>`) so styles never collide with host pages.
- Avoid generic filenames like `test.html` or `demo2.html`.

### Reusable Component Submission Structure

When contributing a standalone component bundle, place it in its own folder under the relevant category in `modules/` (or a proposed `submissions/<component-name>/` directory if requested during review). Include **only the files your component actually needs**:

```text
component-name/
├── preview.html       # Self-contained interactive preview page
├── component.html     # Clean copy-ready HTML markup
├── component.css      # Scoped CSS styles & reduced-motion rules
├── component.js       # Optional JS (omit for CSS-only components)
├── thumbnail.png      # Optional static preview image
├── README.md          # Component-specific installation & API guide
└── metadata.json      # Structured component metadata
```

> **Existing Animora `modules/` Integration:**  
> Animora's build script (`scripts/sync-modules.mjs`) automatically scans `modules/` for self-contained `.html` components, extracts their HTML/CSS/JS, generates installation instructions, and registers them in the marketplace catalog on `npm run build`.

---

## 4. Required Metadata (`metadata.json`)

Include a `metadata.json` file alongside multi-file submissions:

```json
{
  "name": "Lilypad Bounce Button",
  "description": "A tactile sage-green button with a spring hover lift and soft ink border.",
  "category": "CSS Buttons",
  "author": {
    "github": "your-github-username",
    "url": "https://github.com/your-github-username"
  },
  "preview": {
    "entry": "preview.html",
    "recommendedHeight": 320,
    "interactive": true
  },
  "requiredFiles": [
    "component.html",
    "component.css"
  ],
  "dependencies": [],
  "standalone": true,
  "frameworks": ["Vanilla HTML/CSS/JS"],
  "installation": {
    "headTags": [],
    "scriptType": "none",
    "events": ["CSS :hover, :active, :focus-visible"],
    "customizableTokens": ["--lilypad-bg", "--lilypad-shadow"]
  },
  "license": "Pending repository owner approval"
}
```

---

## 5. Previews & Installation Instructions

Every submission must include:
1. **A real working preview** (`preview.html` or self-contained module HTML) — never a static placeholder.
2. **Accurate installation instructions** (`README.md`) detailing:
   - Exact filenames to copy and where to place them.
   - How to load CSS and JavaScript (plain `<script defer>` vs `<script type="module">`, or CSS-only).
   - Any external dependencies (avoid heavy dependencies whenever possible).
   - Real exported APIs, events, callbacks, and customizable CSS variables/options.
   - Do **not** reference non-existent npm packages or fake CDN URLs.

---

## 6. Code Quality, Accessibility & Reduced Motion

All contributions must meet these standards before approval:

- **Self-contained & isolated**: Components must work outside Animora's marketplace shell without relying on Animora's internal page styles.
- **No secrets or unsafe code**: Never include API keys, tokens, eval-based untrusted execution, or tracking scripts.
- **Keyboard accessibility**:
  - Use semantic `<button>`, `<a>`, `<input>`, or proper `role` + `aria-*` attributes.
  - Ensure all interactive controls are reachable via `Tab` and operable via `Enter` / `Space`.
  - Provide visible `:focus-visible` focus rings.
- **Reduced motion (`prefers-reduced-motion`)**:
  - Always include a `@media (prefers-reduced-motion: reduce)` rule (or `window.matchMedia('(prefers-reduced-motion: reduce)')` check in JS/Canvas/Three.js animations) that disables or tones down continuous or large-scale motion.
- **Responsive layout**: Verify the component looks clean on mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) without clipping or horizontal overflow.

---

## 7. Testing & Submitting Your Pull Request

Before opening a Pull Request:

1. Test your component standalone in a browser (verify interactions, console has zero errors, and mobile layout works).
2. If you added a file under `modules/`, run:
   ```bash
   npm run build
   npm run preview
   ```
   Confirm your component appears in **Explore** with accurate category counts, live preview, code tabs, and ZIP download.
3. Push your branch to your fork and open a Pull Request against `spixcy/Animora` (`main`), completing the Pull Request checklist.

### How Pull Requests Are Reviewed
- Maintainers verify visual cohesion with Animora, standalone portability, accessibility, reduced-motion compliance, and build stability (`npm run build`).
- Requested changes will be discussed directly on the PR thread.
- Once approved and merged, the component becomes part of the Animora Marketplace!
