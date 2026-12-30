/* Forest template. Its styles are in forest.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "forest",
  name: "Forest",
  category: "Professional",
  description: "A calm green sidebar for contact and skills, with numbered projects.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "forest", name: "Forest", swatch: ["#1F3D2B", "#D3E4C8"], colors: {} },
    {
      id: "autumn", name: "Autumn", swatch: ["#5A2E16", "#F3D9BF"],
      colors: {
        "--side-bg": "#5A2E16", "--side-surface": "#6E3C20", "--side-border": "#9A6A4C",
        "--side-text": "#FBF3EA", "--side-link": "#F3D9BF",
        "--primary": "#5A2E16", "--text": "#33211A", "--text-muted": "#6B5548", "--accent": "#9A3412",
        "--bg": "#F7F0E6", "--surface": "#FDFAF5", "--border": "#E2D2BE"
      }
    },
    {
      id: "lake", name: "Lake", swatch: ["#173B4F", "#CFE6F1"],
      colors: {
        "--side-bg": "#173B4F", "--side-surface": "#22506A", "--side-border": "#4F7F99",
        "--side-text": "#EEF6FA", "--side-link": "#CFE6F1",
        "--primary": "#173B4F", "--text": "#1B2C36", "--text-muted": "#4E6470", "--accent": "#155E75",
        "--bg": "#EAF2F5", "--surface": "#F8FBFC", "--border": "#C4D7E0"
      }
    }
  ],

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const sidebar = addParts(createElement("div", "pf-sidebar"), [
      createPhoto(data.personal),
      createContact(data.contact),
      createSkills(data.skills)
    ]);

    const content = addParts(createElement("div", "pf-content"), [
      createIntro(data.personal),
      createProjects(data.projects),
      createEducation(data.education)
    ]);

    return addParts(createElement("div", "portfolio-body"), [sidebar, content]);
  },

  // Same rules as forest.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-forest {
  --side-bg: #1F3D2B;
  --side-surface: #2C5039;
  --side-border: #5E7F68;
  --side-text: #F1F5EC;
  --side-link: #D3E4C8;

  --primary: #1F3D2B;
  --text: #22301F;
  --text-muted: #55624F;
  --accent: #8A4B1F;
  --bg: #EEF3EA;
  --surface: #FAFBF7;
  --border: #C9D6C0;
}

.tpl-forest .portfolio-body {
  gap: 32px;
  width: 100%;
  max-width: none;
  padding: 32px 0;
}

.tpl-forest .pf-content { display: contents; }

.tpl-forest .pf-intro,
.tpl-forest .pf-projects,
.tpl-forest .pf-education { padding: 0 24px; }

.tpl-forest .pf-intro { order: -1; }

.tpl-forest .pf-sidebar {
  --text: var(--side-text);
  --text-muted: var(--side-link);
  --accent: var(--side-link);
  --bg: var(--side-bg);
  --surface: var(--side-surface);
  --border: var(--side-border);

  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 32px 24px;
  color: var(--text);
  background: var(--bg);
}

.tpl-forest .pf-sidebar:empty { display: none; }

.tpl-forest .pf-sidebar:empty + .pf-content { grid-column: 1 / -1; }

.tpl-forest .pf-photo {
  width: 112px;
  height: 112px;
  border-radius: 24px;
}

.tpl-forest .pf-name { font-size: 2rem; }

.tpl-forest .pf-title { color: var(--accent); }

.tpl-forest .pf-contact-list { flex-direction: column; }

.tpl-forest .pf-project-grid {
  grid-template-columns: minmax(0, 1fr);
  counter-reset: project;
}

.tpl-forest .pf-project {
  padding: 16px 20px;
  border-radius: 6px;
  counter-increment: project;
}

.tpl-forest .pf-project .pf-item-title::before {
  content: counter(project, decimal-leading-zero);
  margin-right: 12px;
  color: var(--accent);
}

@container (min-width: 520px) {
  .tpl-forest .portfolio-body {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 0;
    min-height: 480px;
    padding: 0;
  }

  .tpl-forest .pf-content {
    display: flex;
    flex-direction: column;
    gap: 32px;
    max-width: 880px;
    padding: 32px 24px;
  }

  .tpl-forest .pf-intro,
  .tpl-forest .pf-projects,
  .tpl-forest .pf-education { padding: 0; }
}

@container (min-width: 900px) {
  .tpl-forest .portfolio-body { grid-template-columns: 300px minmax(0, 1fr); }

  .tpl-forest .pf-sidebar { padding: 48px 32px; }

  .tpl-forest .pf-content { padding: 48px; }
}

@media screen {
  .tpl-forest {
    display: flex;
    flex-direction: column;
  }

  .tpl-forest .portfolio-body { flex: 1 0 auto; }

  body > .tpl-forest { min-height: 100vh; }
}
`
});
