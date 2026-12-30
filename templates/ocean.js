/* Ocean Breeze template. Its styles are in ocean.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "ocean",
  name: "Ocean Breeze",
  category: "Colorful",
  description: "A wide blue-to-teal header with your projects in white cards.",
  colors: ["#1D4ED8", "#0F766E", "#F0F9FF", "#FFFFFF"], // swatches in the gallery

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const header = addParts(createElement("div", "pf-header"), [
      createPhoto(data.personal),
      createIntro(data.personal)
    ]);

    // Two short sections that share one row
    const columns = addParts(createElement("div", "pf-columns"), [
      createEducation(data.education),
      createContact(data.contact)
    ]);

    const main = addParts(createElement("div", "pf-main"), [
      createSkills(data.skills),
      createProjects(data.projects),
      columns
    ]);

    return addParts(createElement("div", "portfolio-body"), [header, main]);
  },

  // Same rules as ocean.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-ocean {
  --primary: #0F766E;
  --text: #0F2A43;
  --text-muted: #475569;
  --accent: #0F766E;
  --bg: #F0F9FF;
  --surface: #FFFFFF;
  --border: #BAE6FD;
}

.tpl-ocean .portfolio-body {
  gap: 0;
  max-width: none;
  padding: 0;
}

.tpl-ocean .pf-header {
  --text: #FFFFFF;
  --text-muted: #FFFFFF;

  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px max(24px, calc(50% - 416px));
  color: var(--text);
  background: linear-gradient(120deg, #1D4ED8, #0F766E);
  border-radius: 0 0 32px 32px;
}

.tpl-ocean .pf-photo {
  flex-shrink: 0;
  width: 112px;
  height: 112px;
  border: 3px solid #FFFFFF;
}

.tpl-ocean .pf-initials { color: var(--accent); }

.tpl-ocean .pf-name { font-size: 2rem; }

.tpl-ocean .pf-main {
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
  padding: 32px 24px;
}

.tpl-ocean .pf-heading {
  padding: 0 0 0 12px;
  border: 0;
  border-left: 4px solid var(--accent);
}

.tpl-ocean .chip {
  color: #FFFFFF;
  background: var(--accent);
  border-color: var(--accent);
  border-radius: 999px;
}

.tpl-ocean .pf-project-grid {
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
}

.tpl-ocean .pf-project {
  padding: 20px;
  border-radius: 20px;
}

.tpl-ocean .pf-columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
  gap: 32px;
}

.tpl-ocean .pf-columns:empty { display: none; }

.tpl-ocean .pf-contact-list { flex-direction: column; }

@container (min-width: 520px) {
  .tpl-ocean .pf-header {
    flex-direction: row;
    align-items: center;
    gap: 32px;
  }

  .tpl-ocean .pf-intro {
    flex: 1;
    min-width: 0;
  }
}
`
});
