<div align="center">

# 🐸 Animora — Cozy UI Shop & Interactive Component Studio

<img width="2720" height="1530" alt="main main" src="https://github.com/user-attachments/assets/1916e4db-768a-4128-a77b-bab33a88c6f2" />












**A handcrafted digital boutique of tactile UI components, 3D Three.js character interactions, animated day/night toggles, typing companions, and full interactive UI kits.**

[![GitHub Repo](https://img.shields.io/badge/GitHub-spixcy%2FAnimora-1a1a12?style=for-the-badge&logo=github&logoColor=ffe66d)](https://github.com/spixcy/Animora)
[![React](https://img.shields.io/badge/React-19-9ee37d?style=for-the-badge&logo=react&logoColor=1a1a12)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-ffe66d?style=for-the-badge&logo=vite&logoColor=1a1a12)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-aee5ff?style=for-the-badge&logo=threedotjs&logoColor=1a1a12)](https://threejs.org/)

[Explore Marketplace](#-whats-inside) • [Immersive Preview Studio](#-immersive-preview-studio) • [Quick Start](#-quick-start) • [Architecture](#-project-structure) • [Contributing](#-contributing)

</div>

---

## ✨ Overview

**Animora** is an interactive UI component marketplace and visual studio built with **React**, **Vite**, and **Three.js**. Every component can be explored live inside a spacious interactive preview workspace, tested in an in-app full-screen demo mode, inspected across split **HTML / CSS / JavaScript / SVG / React** source tabs, and exported as standalone files or a ready-to-run **ZIP package**.

---

## 🎛️ Key Features

### 🖥️ Immersive Preview Studio
- **Spacious Live Workspace:** Opens components in a `95vw × 92vh` interactive studio with live pointer, keyboard, Canvas 2D, SVG, and Three.js WebGL execution.
- **Stage Expansion & In-App Full Demo:** Toggle **Expand Stage** (`~78vh`) or **Open Full Demo** (`96vh` viewport-filling overlay) without leaving Animora or losing interactive component state.
- **Split Source Explorer:** Inspect syntax-highlighted **HTML**, **CSS**, **JavaScript**, **SVG** (when applicable), **React / JSX** (when applicable), and step-by-step **Installation Instructions**.
- **Zero-Friction Export:** Copy individual snippets, save single files (`.html`, `.css`, `.js`, `.svg`), copy agent-ready installation prompts, or download a complete **`.zip`** bundle (`index.html`, component files, and `README.md`).

### 🎨 Visual Component Studio
- Live interactive builder (`#studio`) for customizing buttons, toggles, cards, inputs, checkboxes, forms, loaders, tooltips, and patterns.
- Switch between **CSS** and **Tailwind CSS** output with instant live preview and code export.

### 🐸 Froggy Puddle Store & Community Pond
- Interactive **Three.js 3D diorama** in the hero section with camera presets for *Reader Frog* and *Shopkeeper Frog*.
- Live GitHub-connected **Community Pond** displaying repository stars, forks, contributors, and contribution workflows.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** `18+`
- **npm** `9+`

### Installation & Development

```bash
# 1. Clone the repository
git clone https://github.com/spixcy/Animora.git
cd Animora

# 2. Install dependencies
npm install

# 3. Sync HTML modules & start the Vite dev server
npm run sync:modules
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local Vite development server |
| `npm run sync:modules` | Parses `modules/` & `frog three js/`, splits HTML/CSS/JS/SVG/React payloads, and generates `src/data/modulesCatalog.generated.js` |
| `npm run build` | Runs `sync:modules` and builds the production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally |


---

## 🤝 Contributing

Contributions, new cozy components, and bug fixes are always welcome at the **Animora Community Pond**:

- Read [CONTRIBUTING.md](https://github.com/spixcy/Animora/blob/main/CONTRIBUTING.md)
- [Submit a Component](https://github.com/spixcy/Animora/issues/new?template=component_submission.yml)
- [Report a Bug](https://github.com/spixcy/Animora/issues/new?template=bug_report.yml) or [Request a Feature](https://github.com/spixcy/Animora/issues/new?template=feature_request.yml)

<div align="center">
  <sub>Handcrafted with cozy care • © 2026 Animora Studio</sub>
</div>
