/* Neon Dev template. Its styles are in neon.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "neon",
  name: "Neon Dev",
  category: "Developer",
  description: "A dark terminal look, with projects shown like code files.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "matrix", name: "Matrix", swatch: ["#39FF14", "#22D3EE"], colors: {} },
    {
      id: "synthwave", name: "Synthwave", swatch: ["#FF5FD2", "#7DD3FC"],
      colors: {
        "--neon": "#FF5FD2",
        "--primary": "#FF5FD2", "--text": "#F3E8FF", "--text-muted": "#B5A3CC", "--accent": "#7DD3FC",
        "--bg": "#140B1F", "--surface": "#1F1230", "--border": "#3D2A58"
      }
    },
    {
      id: "amber", name: "Amber", swatch: ["#FFB000", "#120D05"],
      colors: {
        "--neon": "#FFB000",
        "--primary": "#FFB000", "--text": "#FFF4DC", "--text-muted": "#BFAE8C", "--accent": "#FDE68A",
        "--bg": "#120D05", "--surface": "#1D160B", "--border": "#43351B"
      }
    }
  ],
  theme: "dark",

  // An extra Google font, also added to the downloaded HTML file
  fontUrl: "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&display=swap",

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const hero = addParts(createElement("div", "pf-hero"), [
      createPhoto(data.personal),
      createIntro(data.personal)
    ]);

    const aside = addParts(createElement("div", "pf-aside"), [
      createSkills(data.skills),
      createEducation(data.education),
      createContact(data.contact)
    ]);

    const columns = addParts(createElement("div", "pf-columns"), [
      createProjects(data.projects),
      aside
    ]);

    return addParts(createElement("div", "portfolio-body"), [hero, columns]);
  },

  // Same rules as neon.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-neon {
  --neon: #39FF14;

  --primary: #39FF14;
  --text: #E6EDF3;
  --text-muted: #9DA9B5;
  --accent: #22D3EE;
  --bg: #0A0E14;
  --surface: #111822;
  --border: #2B3A4A;
}

.tpl-neon .portfolio-body { max-width: 1000px; }

.tpl-neon .pf-name,
.tpl-neon .pf-title,
.tpl-neon .pf-heading,
.tpl-neon .pf-item-title,
.tpl-neon .pf-initials,
.tpl-neon .pf-year,
.tpl-neon .chip,
.tpl-neon .pf-hero::before,
.tpl-neon .pf-project::before { font-family: "JetBrains Mono", Consolas, monospace; }

.tpl-neon .pf-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 60px 24px 24px;
  background: var(--surface);
  border: 1px solid var(--neon);
  border-radius: 10px;
}

.tpl-neon .pf-hero::before,
.tpl-neon .pf-project::before {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 36px;
  padding-left: 76px;
  font-size: 0.8125rem;
  line-height: 36px;
  color: var(--text-muted);
  background:
    radial-gradient(circle at 20px 50%, #FF5F57 5px, transparent 6px),
    radial-gradient(circle at 38px 50%, #FEBC2E 5px, transparent 6px),
    radial-gradient(circle at 56px 50%, #28C840 5px, transparent 6px);
  border-bottom: 1px solid var(--border);
}

.tpl-neon .pf-hero::before { content: "~/portfolio"; }

.tpl-neon .pf-photo {
  flex-shrink: 0;
  border: 2px solid var(--accent);
  border-radius: 10px;
}

.tpl-neon .pf-initials { color: var(--accent); }

.tpl-neon .pf-name {
  font-size: 1.875rem;
  color: var(--neon);
}

.tpl-neon .pf-title { color: var(--accent); }

.tpl-neon .pf-title::before { content: "$ "; }

.tpl-neon .pf-heading {
  padding: 0;
  color: var(--accent);
  border: 0;
}

.tpl-neon .pf-heading::before { content: "// "; }

.tpl-neon .pf-columns {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
}

.tpl-neon .pf-projects {
  flex: 2 1 320px;
  min-width: 0;
}

.tpl-neon .pf-aside {
  display: flex;
  flex: 1 1 200px;
  flex-direction: column;
  gap: 32px;
  min-width: 0;
}

.tpl-neon .pf-aside:empty { display: none; }

.tpl-neon .pf-project-grid {
  grid-template-columns: minmax(0, 1fr);
  counter-reset: project;
}

.tpl-neon .pf-project {
  position: relative;
  padding: 52px 20px 20px;
  border-radius: 10px;
  counter-increment: project;
}

.tpl-neon .pf-project::before { content: "project-" counter(project) ".js"; }

.tpl-neon .pf-item-title { color: var(--neon); }

.tpl-neon .chip {
  gap: 0;
  padding: 4px 10px;
  color: var(--text);
  background: var(--surface);
  border-color: var(--neon);
  border-radius: 4px;
}

.tpl-neon .chip::before {
  content: ">";
  margin-right: 8px;
  color: var(--neon);
}

.tpl-neon .pf-contact-list { flex-direction: column; }

@container (min-width: 520px) {
  .tpl-neon .pf-hero { flex-direction: row; }

  .tpl-neon .pf-intro {
    flex: 1;
    min-width: 0;
  }
}
`
});
