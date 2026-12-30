/* ==========================================================================
   portfolio-css.js - the styles of the user's portfolio, kept as text.

   Why not in style.css? "Download HTML" must put these styles inside the
   downloaded file. When the site is opened by double-clicking index.html,
   browsers do not let JavaScript read a .css file. Keeping the styles as text
   means the preview and the download always use exactly the same rules.

   Colours still come only from the theme variables in style.css.
   "pf-" is short for portfolio.
   ========================================================================== */

const PORTFOLIO_CSS = `
.portfolio {
  flex: 1 0 auto;
  /* Lets the @container rules below react to the width of the portfolio itself,
     not the screen. This is how the Desktop / Mobile buttons work. */
  container-type: inline-size;
  color: var(--text);
  background: var(--bg);
  overflow-wrap: anywhere; /* long words and addresses wrap */
}

/* All templates start as one column, which is also the phone layout */
.portfolio-body {
  display: flex;
  flex-direction: column;
  gap: 32px;
  max-width: 800px;
  margin: 0 auto;
  padding: 32px 24px;
}

.placeholder {
  color: var(--text-muted);
  font-style: italic;
}

.pf-photo {
  display: block;
  width: 96px;
  height: 96px;
  object-fit: cover; /* crops instead of stretching */
  border: 1px solid var(--border);
  border-radius: 50%;
}

.pf-initials {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  font-weight: 600;
  color: var(--text-muted);
  background: var(--surface);
}

.pf-name {
  margin-bottom: 4px;
  font-size: 1.75rem;
}

.pf-title {
  margin-bottom: 12px;
  color: var(--text-muted);
}

.pf-bio,
.pf-description {
  white-space: pre-line; /* keep the line breaks the user typed */
}

.pf-bio { margin: 0; }

.pf-heading {
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border);
}

.pf-project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.pf-project { padding: 16px; }

.pf-description { margin-bottom: 8px; }

.pf-item-title { margin: 0 0 4px; }

.pf-education-item { margin-bottom: 16px; }

.pf-education-item p { margin: 0; }

.pf-year {
  font-size: 0.875rem;
  color: var(--text-muted);
}

.pf-contact-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Minimal: centred header and extra white space */
.portfolio-minimal .portfolio-body {
  gap: 56px;
  max-width: 640px;
  padding: 56px 32px;
}

.portfolio-minimal .pf-photo {
  margin: 0 auto -32px; /* keeps the photo close to the name */
}

.portfolio-minimal .pf-intro { text-align: center; }

.portfolio-minimal .pf-heading {
  padding: 0;
  border: 0;
}

/* Dark: one column on the left. The colours come from data-theme="dark". */
.portfolio-dark .pf-photo { margin-bottom: -12px; }

/* Modern on a narrow width: ignore the two column boxes and stack everything,
   with contact moved to the end */
.portfolio-modern .pf-sidebar,
.portfolio-modern .pf-content { display: contents; }

.portfolio-modern .pf-contact { order: 1; }

/* Modern on a wide width: sidebar left, content right */
@container (min-width: 440px) {
  .portfolio-modern .portfolio-body {
    display: grid;
    grid-template-columns: 170px minmax(0, 1fr);
    gap: 0;
    max-width: none;
    min-height: 480px;
    padding: 0;
  }

  .portfolio-modern .pf-sidebar,
  .portfolio-modern .pf-content {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding: 32px 20px;
  }

  .portfolio-modern .pf-sidebar {
    background: var(--surface);
    border-right: 1px solid var(--border);
  }

  .portfolio-modern .pf-contact-list { flex-direction: column; }
}

/* Modern on a full page: more room for both columns */
@container (min-width: 900px) {
  .portfolio-modern .portfolio-body { grid-template-columns: 280px minmax(0, 1fr); }

  .portfolio-modern .pf-sidebar { padding: 48px 32px; }

  .portfolio-modern .pf-content {
    max-width: 960px;
    padding: 48px;
  }
}

@media print {
  .portfolio {
    /* Print background colours too, which the Dark template needs */
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  /* Do not split a card between two pages or leave a heading on its own */
  .pf-project,
  .pf-education-item { break-inside: avoid; }

  .pf-heading { break-after: avoid; }
}
`;

/* Only for the downloaded file. On the website, style.css already does this. */
const DOWNLOAD_CSS = `
* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: "Inter", system-ui, sans-serif;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
}

h2, h3, h4 { margin: 0 0 12px; line-height: 1.25; }
h3 { font-size: 1.125rem; }
p { margin: 0 0 16px; }
a { color: var(--accent); }

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.chip-list { display: flex; flex-wrap: wrap; gap: 8px; }

.chip {
  padding: 6px 14px;
  font-size: 0.875rem;
  border: 1px solid var(--border);
  border-radius: 8px;
}

@page { margin: 12mm; }

@media screen {
  .portfolio-modern .portfolio-body { min-height: 100vh; }
}
`;
