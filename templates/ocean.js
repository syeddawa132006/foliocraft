/* Ocean Breeze template. Its styles are in ocean.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "ocean",
  name: "Ocean Breeze",
  category: "Colorful",
  description: "A wide blue-to-teal header with your projects in white cards.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "ocean", name: "Ocean", swatch: ["#1D4ED8", "#0F766E"], colors: {} },
    {
      id: "lagoon", name: "Lagoon", swatch: ["#0E7490", "#047857"],
      colors: {
        "--header-start": "#0E7490", "--header-end": "#047857",
        "--primary": "#047857", "--text": "#0B3B36", "--text-muted": "#3F5F5B", "--accent": "#047857",
        "--bg": "#ECFDF5", "--border": "#A7F3D0"
      }
    },
    {
      id: "night", name: "Night", swatch: ["#0B1726", "#2DD4BF"],
      colors: {
        "--header-start": "#1E3A8A", "--header-end": "#155E75", "--chip-text": "#0B1726",
        "--primary": "#2DD4BF", "--text": "#E2F1FA", "--text-muted": "#9FB6C8", "--accent": "#2DD4BF",
        "--bg": "#0B1726", "--surface": "#13253A", "--border": "#27425E"
      }
    }
  ],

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
  --header-start: #1D4ED8;
  --header-end: #0F766E;
  --chip-text: #FFFFFF;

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
  background: linear-gradient(120deg, var(--header-start), var(--header-end));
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
  color: var(--chip-text);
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
