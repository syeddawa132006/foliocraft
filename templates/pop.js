/* Bold Pop template. Its styles are in pop.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "pop",
  name: "Bold Pop",
  category: "Creative",
  description: "A bright poster with your name in very large letters.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "lemon", name: "Lemon", swatch: ["#FFE600", "#111111"], colors: {} },
    { id: "bubblegum", name: "Bubblegum", swatch: ["#FF8AC4", "#111111"], colors: { "--pop-color": "#FF8AC4" } },
    { id: "aqua", name: "Aqua", swatch: ["#6EE7F5", "#111111"], colors: { "--pop-color": "#6EE7F5" } }
  ],

  // An extra Google font, also added to the downloaded HTML file
  fontUrl: "https://fonts.googleapis.com/css2?family=Archivo+Black&display=swap",

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const hero = addParts(createElement("div", "pf-hero"), [
      createIntro(data.personal),
      createPhoto(data.personal)
    ]);

    return addParts(createElement("div", "portfolio-body"), [
      hero,
      createSkills(data.skills),
      createProjects(data.projects),
      createEducation(data.education),
      createContact(data.contact)
    ]);
  },

  // Same rules as pop.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-pop {
  --pop-color: #FFE600;
  --pop-black: #111111;

  --primary: #111111;
  --text: #111111;
  --text-muted: #333333;
  --accent: #111111;
  --bg: #FFFFFF;
  --surface: #FFFFFF;
  --border: #111111;
}

.tpl-pop .portfolio-body {
  gap: 0;
  max-width: none;
  padding: 0;
}

.tpl-pop .pf-hero,
.tpl-pop .pf-skills,
.tpl-pop .pf-projects,
.tpl-pop .pf-education,
.tpl-pop .pf-contact {
  padding: 40px max(24px, calc(50% - 480px));
  border-bottom: 6px solid var(--pop-black);
}

.tpl-pop .pf-name,
.tpl-pop .pf-heading,
.tpl-pop .pf-initials {
  font-family: "Archivo Black", Impact, sans-serif;
  font-weight: 400;
}

.tpl-pop .pf-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  background: var(--pop-color);
}

.tpl-pop .pf-intro { display: contents; }

.tpl-pop .pf-name {
  grid-row: 1;
  margin-bottom: 20px;
  font-size: clamp(2rem, 9cqi, 6rem);
  line-height: 1;
  text-transform: uppercase;
}

.tpl-pop .pf-photo {
  grid-row: 2;
  width: 128px;
  height: 128px;
  margin-bottom: 20px;
  border: 5px solid var(--pop-black);
  border-radius: 0;
}

.tpl-pop .pf-initials {
  font-size: 2.5rem;
  color: var(--pop-black);
}

.tpl-pop .pf-title {
  grid-row: 3;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text);
}

.tpl-pop .pf-bio { grid-row: 4; }

.tpl-pop .pf-heading {
  margin-bottom: 20px;
  padding: 0;
  font-size: 1.75rem;
  text-transform: uppercase;
  border: 0;
}

.tpl-pop .pf-skills,
.tpl-pop .pf-contact {
  --text: #FFFFFF;
  --text-muted: var(--pop-color);
  --accent: var(--pop-color);

  color: var(--text);
  background: var(--pop-black);
}

.tpl-pop .chip {
  font-weight: 700;
  color: var(--pop-black);
  background: var(--pop-color);
  border: 0;
  border-radius: 0;
}

.tpl-pop .pf-project-grid {
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
}

.tpl-pop .pf-project {
  padding: 20px;
  border: 5px solid var(--pop-black);
  border-radius: 0;
}

.tpl-pop .pf-project:nth-child(even) { background: var(--pop-color); }

.tpl-pop .pf-project a { font-weight: 700; }

.tpl-pop .pf-item-title {
  font-size: 1.25rem;
  font-weight: 700;
}

.tpl-pop .pf-education { background: var(--pop-color); }

.tpl-pop .pf-education-item {
  margin: 0;
  padding: 12px 0;
  border-top: 3px solid var(--pop-black);
}

.tpl-pop .pf-contact a {
  font-size: 1.125rem;
  font-weight: 700;
}

@container (min-width: 520px) {
  .tpl-pop .pf-hero {
    grid-template-rows: auto auto 1fr;
    grid-template-columns: auto minmax(0, 1fr);
  }

  .tpl-pop .pf-name { grid-column: 1 / -1; }

  .tpl-pop .pf-photo {
    grid-row: 2 / 4;
    grid-column: 1;
    margin: 0 24px 0 0;
  }

  .tpl-pop .pf-title {
    grid-row: 2;
    grid-column: 2;
  }

  .tpl-pop .pf-bio {
    grid-row: 3;
    grid-column: 2;
  }
}

@media print {
  .tpl-pop .pf-hero,
  .tpl-pop .pf-skills,
  .tpl-pop .pf-contact { break-inside: avoid; }
}
`
});
