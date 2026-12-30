/* Forest template. Its styles are in forest.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "forest",
  name: "Forest",
  category: "Professional",
  description: "A calm green sidebar for contact and skills, with numbered projects.",
  colors: ["#1F3D2B", "#EEF3EA", "#D3E4C8", "#8A4B1F"], // swatches in the gallery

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
  --text: #F1F5EC;
  --text-muted: #D3E4C8;
  --accent: #D3E4C8;
  --bg: #1F3D2B;
  --surface: #2C5039;
  --border: #5E7F68;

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
