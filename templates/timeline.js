/* Timeline template. Its styles are in timeline.css.
   The create...() and addParts() helpers come from js/preview.js.
   The portfolio data has dates only for education, so projects have none. */

registerTemplate({
  id: "timeline",
  name: "Timeline",
  category: "Professional",
  description: "Your education and projects along a line, with dates and bright dots.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "coral", name: "Coral", swatch: ["#F9705A", "#1F2A37"], colors: {} },
    {
      id: "indigo", name: "Indigo", swatch: ["#818CF8", "#1E1B4B"],
      colors: {
        "--dot": "#818CF8",
        "--primary": "#1E1B4B", "--text": "#1E1B4B", "--text-muted": "#5B5F80", "--accent": "#4338CA",
        "--surface": "#F6F7FD", "--border": "#D8DAF0"
      }
    },
    {
      id: "mint", name: "Mint", swatch: ["#34D399", "#16302A"],
      colors: {
        "--dot": "#34D399",
        "--primary": "#16302A", "--text": "#16302A", "--text-muted": "#55695F", "--accent": "#047857",
        "--surface": "#F4FAF7", "--border": "#D0E3DA"
      }
    }
  ],

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const header = addParts(createElement("div", "pf-header"), [
      createPhoto(data.personal),
      createIntro(data.personal)
    ]);

    const timeline = addParts(createElement("div", "pf-timeline"), [
      createEducation(data.education),
      createProjects(data.projects)
    ]);

    const columns = addParts(createElement("div", "pf-columns"), [
      createSkills(data.skills),
      createContact(data.contact)
    ]);

    return addParts(createElement("div", "portfolio-body"), [header, timeline, columns]);
  },

  // Same rules as timeline.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-timeline {
  --dot: #F9705A;

  --primary: #1F2A37;
  --text: #1F2A37;
  --text-muted: #5B6675;
  --accent: #C2402F;
  --bg: #FFFFFF;
  --surface: #F6F8FA;
  --border: #D5DCE4;
}

.tpl-timeline .portfolio-body {
  gap: 40px;
  padding: 40px 24px;
}

.tpl-timeline .pf-header {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tpl-timeline .pf-photo {
  flex-shrink: 0;
  width: 112px;
  height: 112px;
  border: 3px solid var(--dot);
}

.tpl-timeline .pf-name { font-size: 2.25rem; }

.tpl-timeline .pf-timeline {
  --line: 9px;
  --text-start: 36px;

  position: relative;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.tpl-timeline .pf-timeline:empty { display: none; }

.tpl-timeline .pf-timeline::before {
  content: "";
  position: absolute;
  top: 8px;
  bottom: 0;
  left: var(--line);
  width: 2px;
  background: var(--border);
}

.tpl-timeline .pf-timeline .pf-heading {
  position: relative;
  padding: 0 0 0 var(--text-start);
  color: var(--accent);
  border: 0;
}

.tpl-timeline .pf-education-item,
.tpl-timeline .pf-project {
  position: relative;
  padding: 0 0 0 var(--text-start);
}

.tpl-timeline .pf-timeline .pf-heading::before,
.tpl-timeline .pf-education-item::before,
.tpl-timeline .pf-project::before {
  content: "";
  position: absolute;
  border-radius: 50%;
}

.tpl-timeline .pf-timeline .pf-heading::before {
  top: 1px;
  left: calc(var(--line) - 9px);
  width: 20px;
  height: 20px;
  background: var(--dot);
}

.tpl-timeline .pf-education-item::before,
.tpl-timeline .pf-project::before {
  top: 6px;
  left: calc(var(--line) - 6px);
  width: 14px;
  height: 14px;
  background: var(--bg);
  border: 3px solid var(--dot);
}

.tpl-timeline .pf-education-item {
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}

.tpl-timeline .pf-education-item:last-child { margin-bottom: 0; }

.tpl-timeline .pf-year {
  order: -1;
  font-weight: 600;
}

.tpl-timeline .pf-project-grid {
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
}

.tpl-timeline .pf-project {
  background: none;
  border: 0;
  border-radius: 0;
}

.tpl-timeline .pf-columns {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
  gap: 32px;
}

.tpl-timeline .pf-columns:empty { display: none; }

@container (min-width: 520px) {
  .tpl-timeline .pf-header {
    flex-direction: row;
    align-items: center;
    gap: 28px;
  }

  .tpl-timeline .pf-intro {
    flex: 1;
    min-width: 0;
  }

  .tpl-timeline .pf-timeline {
    --line: 120px;
    --text-start: 148px;
  }

  .tpl-timeline .pf-education-item {
    display: grid;
    grid-template-columns: 100px minmax(0, 1fr);
    column-gap: 48px;
    padding: 0;
  }

  .tpl-timeline .pf-education-item > * { grid-column: 2; }

  .tpl-timeline .pf-education-item > .pf-year {
    grid-row: 1 / span 2;
    grid-column: 1;
    order: 0;
    padding-top: 2px;
    text-align: right;
  }
}
`
});
