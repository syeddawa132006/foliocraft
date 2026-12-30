# FolioCraft

A frontend-only student portfolio builder for an HCI course.
Plain HTML, CSS and vanilla JavaScript only. No backend, no frameworks, no npm,
no build tools. The design must follow Nielsen's 10 usability heuristics.

## Working rules (whole project)

- Do not ask the user any questions or for confirmation. Make sensible decisions yourself.
- Create and edit files directly.
- Do not run any server, terminal command or browser. The user will test at the end.
- When done, list the files created or changed in 3 to 5 lines.
- Keep code simple and well commented so a student can explain it in a viva.

## Theme: "Minimal mono"

The CSS variables live at the top of `css/style.css`. Use ONLY these variables for
colour everywhere; never hard-code a colour.

| Variable       | Light     | Dark (`[data-theme="dark"]` on `<html>`) |
| -------------- | --------- | ---------------------------------------- |
| `--primary`    | `#111827` | `#F9FAFB` |
| `--text`       | `#111827` | `#F9FAFB` |
| `--text-muted` | `#6B7280` | `#9CA3AF` |
| `--accent`     | `#2563EB` | `#60A5FA` |
| `--bg`         | `#FFFFFF` | `#111827` |
| `--surface`    | `#F9FAFB` | `#1F2937` |
| `--border`     | `#E5E7EB` | `#374151` |

Status (both modes): `--success #16A34A`, `--error #DC2626`, `--warning #F59E0B`

- Font: Inter from Google Fonts.
- Radius: 8px for inputs/buttons, 12px for cards.
- Flat design: no shadows, 1px borders.
- Accent blue only for links, focus and selected items.
- Visible focus ring using `--accent` on all controls. Responsive for mobile.

Reusable classes: `.btn-primary` (filled with `--primary`), `.btn-secondary` (bordered),
`.card`, `.input`, `.input-error`, `.error-text`, `.chip`, `.chip-selected`, `.tooltip`,
`.toast`, `.progress-bar`.

## Structure

- Pages: `index.html`, `templates.html`, `builder.html`, `preview.html`, `help.html`.
- Every page has the same navbar and footer, copied into each file. Change one, change all five.
- Navbar: "FolioCraft" logo left; links Home, Templates, Builder, Help; dark/light toggle
  right. The current page link has `aria-current="page"`, which also styles it.
- `js/ui.js` is loaded in `<head>` on purpose, so the saved theme applies before the page
  is drawn. Page scripts and `js/store.js` go at the end of `<body>`.

- `HEURISTICS.md` lists where each of Nielsen's heuristics is applied. Update it when a listed
  feature changes, and keep the user's screenshots.
- `--error` is too dark for text in dark mode, so error text uses `--text` there and only the
  symbol and field border are red.

## Data (`js/store.js`)

One portfolio object in localStorage, key `foliocraft-data`:

```js
{ template: "minimal",
  variant: "",
  personal: { name, title, bio, photoUrl },
  skills: [],
  projects: [{ title, description, link }],
  education: [{ degree, institute, year }],
  contact: { email, phone, linkedin, github } }
```

Functions: `getData()`, `saveData(data)`, `updateSection(name, value)`, `resetData()`,
`hasFormData()` (true if anything has been filled in; the template does not count).
`saveData` and `updateSection` return `true`/`false`, so pages can report a failed save.

`template` is the id of a registered template and `variant` the id of one of its colour variants
(`""` = the first one). They are chosen in the gallery (`js/templates.js`) or in the builder.
Always save both together with `saveTemplateChoice(templateId, variantId)`; it changes nothing else.

Favourite templates are a separate list of ids in localStorage, key `foliocraft-favourites`:
`getFavourites()` and `toggleFavourite(id)`. Undo and Start over do not affect them.

## Templates (`templates/`, `js/template-registry.js`)

- To add one: create `templates/<id>.js` and `templates/<id>.css`, then add the id to
  `TEMPLATE_IDS` in `js/template-registry.js`. Nothing else needs to change.
- The `.js` file calls `registerTemplate({ id, name, category, description, variants, render, cssCopy })`,
  plus `theme: "dark"` if it uses the dark variables and `fontUrl` if it needs an extra Google font
  (loaded on the site and added to the downloaded HTML).
- `variants` is a list of 3 colour variants: `{ id, name, swatch: [2 hex], colors: { "--text": "#..." } }`.
  The first has `colors: {}` and uses the colours of the `.css` file. `renderPreview` writes the
  others on the portfolio element, so no extra CSS is needed. For this to work, every colour in a
  template's CSS that a variant should change must be a variable set on `.tpl-<id>`.
- `js/variant-swatches.js` draws the colour buttons, for the gallery and the Customize panel.
- `category` is one of Professional, Creative, Colorful, Developer, Minimal.
- `render(data)` returns one element, built with the helpers in `js/preview.js` (`createPhoto`,
  `createIntro`, `createSkills`, `createProjects`, `createEducation`, `createContact`, `addParts`).
  They handle empty sections, unsafe links and placeholders. A template that builds its own
  parts must do the same, and keep the classes `placeholder`, `pf-photo` and `pf-initials`.
- Every CSS rule starts with `.tpl-<id>`. For its own palette, a template sets the colour
  variables on `.tpl-<id>`, and may set them again on a part with another background, such as a
  sidebar. Template files are the only place outside `style.css` with colour values.
- `cssCopy` repeats the rules of the `.css` file, for "Download HTML" when the site is opened from
  disk. Change one, change both. On a web server, Download HTML warns in the console if they differ.
- Text contrast must pass WCAG AA (4.5:1) in every variant, on both `--bg` and `--surface`. Check printing too:
  shared print rules are in `js/portfolio-css.js`.
- `getTemplates()` returns all of them; `getTemplate(id)` gives the default for an unknown id.
  Templates load while the page opens, so draw the first portfolio in `pageshow`.
- `js/sample-data.js` holds the invented student shown in the gallery. It is never saved.
- In the gallery, trying colours, "Preview with my data" and "Surprise me" save nothing. Only
  "Use this template" in the large preview does.

## Builder (`js/builder.js`, `js/validation.js`)

- Fields are linked to the data by attributes: `data-section` on the step, `data-key` on the
  field, `data-check` for its validation rule (`name`, `email`, `link`, `phone`).
- Every change is saved, even while a value is still wrong. Pages that show links or photos
  must check them first: `getErrorMessage("link", url) === ""`.
- Only the name is required. Empty project and education entries are not saved.
- The current step is kept in sessionStorage under `foliocraft-step`.
- Every field change goes through `save()`: it stores the section, shows "Saved ✓", records an
  Undo state and redraws the live preview and strength meter. Only Undo and Start over bypass it.
- The template dropdown and the Customize panel (colour variants) are above the live preview. They
  save through `changeTemplate()`, which records an Undo state and offers Undo in a toast.
- Undo keeps the last 20 whole-portfolio states in memory; typing without a pause is one state.
- Shortcuts: Enter = next field, Shift+Enter = new line, Ctrl+Enter = next step, Ctrl+Z = undo.
  Keep the list in `#shortcuts-dialog` up to date.
- `js/strength.js`: `getStrength(data)` returns `{ percent, hint }`. Its points must total 100.

## Portfolio (`js/preview.js`)

- `renderPreview(data, container)` draws the portfolio. Load `js/validation.js` and
  `js/portfolio-css.js` before it, and `js/template-registry.js` after it.
- Empty sections are left out, and so are links, emails and phone numbers that are not valid.
- Placeholder text such as "Your name" has the class `placeholder`. `js/preview-page.js`
  removes those elements on `preview.html`, so they are never downloaded.
- Styles shared by all templates are text in `js/portfolio-css.js`, not in `style.css`, so "Download HTML" can
  include them (browsers block reading a .css file when the site is opened from disk). They
  react to the width of the portfolio itself (`@container`), not the screen. Colours come
  from `data-theme` on it.
- "Download PDF" is `window.print()`; the print rules are at the end of `style.css`.

## UI helpers (`js/ui.js`)

- `showToast(message, type, actionLabel, onAction)`: bottom of the screen. `type` is
  `"success"`, `"error"`, `"warning"` or `"info"`. The last two arguments are optional (e.g. Undo).
- `initThemeToggle()`: runs automatically on every page; remembers the choice in
  localStorage under `foliocraft-theme`.

Show user-entered text with `textContent`, not `innerHTML`, so typed HTML cannot run.
