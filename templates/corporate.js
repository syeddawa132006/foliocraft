/* Corporate template. Its styles are in corporate.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "corporate",
  name: "Corporate",
  category: "Professional",
  description: "A classic, plain CV. Best for job applications.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "navy", name: "Navy", swatch: ["#1E3A5F", "#CBD5E1"], colors: {} },
    {
      id: "graphite", name: "Graphite", swatch: ["#1F2937", "#D1D5DB"],
      colors: { "--primary": "#1F2937", "--text": "#111827", "--accent": "#1F2937", "--border": "#D1D5DB" }
    },
    {
      id: "burgundy", name: "Burgundy", swatch: ["#7A1F35", "#E3CFD4"],
      colors: { "--primary": "#7A1F35", "--accent": "#7A1F35", "--border": "#E3CFD4" }
    }
  ],

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const header = addParts(createElement("div", "pf-header"), [
      createIntro(data.personal),
      createPhoto(data.personal)
    ]);

    // The usual order of a student CV
    return addParts(createElement("div", "portfolio-body"), [
      header,
      createContact(data.contact),
      createEducation(data.education),
      createSkills(data.skills),
      createProjects(data.projects)
    ]);
  },

  // Same rules as corporate.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-corporate {
  --primary: #1E3A5F;
  --text: #1F2937;
  --text-muted: #4B5563;
  --accent: #1E3A5F;
  --bg: #FFFFFF;
  --surface: #F3F4F6;
  --border: #CBD5E1;

  line-height: 1.5;
}

.tpl-corporate .portfolio-body {
  gap: 24px;
  padding: 40px 32px;
}

.tpl-corporate .pf-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  padding-bottom: 20px;
  border-bottom: 3px solid var(--accent);
}

.tpl-corporate .pf-intro {
  flex: 1;
  min-width: 0;
}

.tpl-corporate .pf-name {
  font-size: 2rem;
  color: var(--accent);
}

.tpl-corporate .pf-title {
  margin-bottom: 8px;
  font-weight: 600;
}

.tpl-corporate .pf-photo {
  flex-shrink: 0;
  border-radius: 4px;
}

.tpl-corporate .pf-initials { display: none; }

.tpl-corporate .pf-heading {
  margin-bottom: 10px;
  padding-bottom: 4px;
  font-size: 1rem;
  text-transform: uppercase;
  color: var(--accent);
}

.tpl-corporate .chip-list { display: block; }

.tpl-corporate .chip {
  display: inline;
  padding: 0;
  font-size: 1rem;
  background: none;
  border: 0;
}

.tpl-corporate .chip:not(:last-child)::after { content: ", "; }

.tpl-corporate .pf-project-grid { grid-template-columns: minmax(0, 1fr); }

.tpl-corporate .pf-project {
  padding: 0;
  background: none;
  border: 0;
  border-radius: 0;
}

.tpl-corporate .pf-description { margin-bottom: 4px; }

.tpl-corporate .pf-education-item {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: 16px;
  margin-bottom: 12px;
}

.tpl-corporate .pf-education-item:last-child { margin-bottom: 0; }

.tpl-corporate .pf-education-item > * { grid-column: 1; }

.tpl-corporate .pf-education-item > .pf-year {
  grid-row: 1;
  grid-column: 2;
  max-width: 160px;
  text-align: right;
}

@media print {
  .tpl-corporate .portfolio-body { padding: 0; }

  .tpl-corporate a[href^="http"]::after { content: " (" attr(href) ")"; }
}
`
});
