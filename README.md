# VOID_UI

**VOID_UI — Very Opinionated Interface Design** is a void-like, retro-futuristic
React component library and live showcase. It evokes early cybernetics and
monochrome CRT monitors: thick solid borders, sharp corners, hard offset
shadows, scanlines, and noise — no rounding, no soft gradients, no corporate
polish. Loud, sharp, and intentional.

Hover the `VOID_UI` brand in the top bar if you want the long version.

## Design philosophy

- **Unapologetic void aesthetics:** strong visual boundaries built on thick,
  solid borders and hard shadows. Buttons lift on hover and press down on
  click with mechanical precision.
- **Cybernetic artifacts:** a faint noise overlay and CRT scanlines sit over
  the whole canvas, giving the interface a tactile, screen-lit feel.
- **Systematic color:** a deliberately restrictive palette. The three accents
  (primary / secondary / warning) are standardized to equal lightness and
  chroma per palette, so none of them wins just by being louder, and every
  accent has a paired `--on-accent-*` text color. See the token comments at
  the top of `frontend/src/styles/void.css`.
- **Two axes of theme:** light/dark mode (dark is a charcoal theme with
  raised panels and muted grey borders, and it follows your OS on first
  load) and two palettes — **Default** (teal / rose / gold) and **Retro**
  (dusty pink / periwinkle / mustard). Toggle them with the `MODE:` and
  `PALETTE:` buttons in the top bar; underneath they just set `data-theme`
  and `data-palette` attributes on `<html>`.

## Screenshots

The showcase in light/dark × Default/Retro (top of the page — headings,
alerts, progress bars, accordion):

| Light / Default | Dark / Default |
| --- | --- |
| ![Light mode, Default palette](docs/screenshots/light-default.png) | ![Dark mode, Default palette](docs/screenshots/dark-default.png) |
| **Light / Retro** | **Dark / Retro** |
| ![Light mode, Retro palette](docs/screenshots/light-retro.png) | ![Dark mode, Retro palette](docs/screenshots/dark-retro.png) |

Buttons lift on hover (shadow grows from 4px to 8px as the button moves
up-left) and press back down on click — `PRIMARY ACTION` is hovered here:

<p><img src="docs/screenshots/button-hover.png" width="520" alt="Button hover: Primary Action lifts with a larger hard shadow"></p>

## Components

Everything in `frontend/src/components/`, styled by the single stylesheet
`frontend/src/styles/void.css` (Space Grotesk + Space Mono are loaded in
`frontend/index.html`):

- **Actions:** `Button`, `ButtonGroup`, `Dropdown`
- **Feedback:** `Alert`, `Badge`, `Modal`, `Toast` / `ToastContainer`,
  `Progress`, `Spinner`, `Placeholder`
- **Navigation:** `Navbar`, `Breadcrumb`, `Tabs`, `Pagination`, `Accordion`
- **Forms:** `Input`, `FileUpload` (plus styled textarea/select/checkbox/radio
  classes in the stylesheet)
- **Structure:** `Card`, `Heading`, `ListGroup`, `Footer`

Variant names are legacy role names: `cyan` = primary, `red` = secondary,
`yellow` = warning. The showcase in `frontend/src/App.jsx` renders the
components with fixed demo data — there is no backend; form submission is
simulated in the browser.

## Getting started

You need Node.js `^20.19.0 || >=22.12.0` (required by Vite 8) and npm.

```bash
git clone https://github.com/SaliqBashir/void_ui.git
cd void_ui/frontend
npm install
npm run dev
```

Then open <http://localhost:5173> to view the showcase. Use the `MODE:` and
`PALETTE:` buttons in the top bar to flip between light/dark and
Default/Retro while you look around.

### Other commands

Run these from `frontend/`:

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server (usually <http://localhost:5173>) |
| `npm run build`   | Production build into `frontend/dist/` (fully static)     |
| `npm run preview` | Serve the production build locally                        |
| `npm run lint`    | Lint with oxlint                                          |

The production build is plain static files — it can be hosted anywhere
static files are served (GitHub Pages, Netlify, any web server).

## Using the components

Import `void.css` once in your entry point, then import components
normally:

```jsx
import './styles/void.css'; // in your main entry
import { Button } from './components/Button';
import { Alert } from './components/Alert';

<Button variant="cyan">Primary Action</Button>
<Alert variant="red">CRITICAL WARNING: core temp exceeding limits.</Alert>
```

Themes are driven purely by CSS custom properties, so you can restyle the
whole system by overriding the `--bg-*`, `--text-*`, `--accent-*`, and
`--on-accent-*` tokens in `void.css`.

## Project structure

```
void_ui/
├── README.md
├── LICENSE
├── docs/screenshots/          # README screenshots
└── frontend/                  # the entire app — no backend
    ├── index.html             # fonts + title shell
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx           # entry point, imports void.css
        ├── App.jsx            # the component showcase
        ├── components/        # the VOID_UI component library
        └── styles/void.css    # design tokens + all component styles
```

## License

MIT — see [LICENSE](LICENSE). Welcome to the Void.
