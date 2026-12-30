/* Magazine template. Its styles are in magazine.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "magazine",
  name: "Magazine",
  category: "Creative",
  description: "A huge serif name, your bio as a quote and two newspaper columns.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "red", name: "Red", swatch: ["#C8102E", "#1A1A1A"], colors: {} },
    {
      id: "cobalt", name: "Cobalt", swatch: ["#1D4ED8", "#14181F"],
      colors: {
        "--primary": "#14181F", "--text": "#14181F", "--text-muted": "#4B5563", "--accent": "#1D4ED8",
        "--bg": "#F8FAFC", "--border": "#CBD2DC"
      }
    },
    {
      id: "olive", name: "Olive", swatch: ["#4D6B1F", "#1A1A1A"],
      colors: { "--accent": "#4D6B1F", "--bg": "#FBFAF3" }
    }
  ],

  // An extra Google font, also added to the downloaded HTML file
  fontUrl: "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap",

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const cover = addParts(createElement("div", "pf-cover"), [
      createIntro(data.personal),
      createPhoto(data.personal)
    ]);

    const main = addParts(createElement("div", "pf-main"), [
      createProjects(data.projects),
      createEducation(data.education),
      createSkills(data.skills),
      createContact(data.contact)
    ]);

    return addParts(createElement("div", "portfolio-body"), [cover, main]);
  },

  // Same rules as magazine.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-magazine {
  --primary: #1A1A1A;
  --text: #1A1A1A;
  --text-muted: #5C5751;
  --accent: #C8102E;
  --bg: #FBFAF7;
  --surface: #FFFFFF;
  --border: #CFCAC0;
}

.tpl-magazine .portfolio-body {
  max-width: 1000px;
  padding: 40px 24px;
}

.tpl-magazine .pf-name,
.tpl-magazine .pf-bio,
.tpl-magazine .pf-heading,
.tpl-magazine .pf-item-title,
.tpl-magazine .pf-initials {
  font-family: "DM Serif Display", Georgia, serif;
  font-weight: 400;
}

.tpl-magazine .pf-cover {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

.tpl-magazine .pf-intro { display: contents; }

.tpl-magazine .pf-title {
  grid-row: 1;
  margin-bottom: 8px;
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--accent);
}

.tpl-magazine .pf-name {
  grid-row: 2;
  margin-bottom: 24px;
  padding-bottom: 20px;
  font-size: clamp(2.5rem, 12cqi, 7.5rem);
  line-height: 1;
  border-bottom: 4px solid var(--text);
}

.tpl-magazine .pf-photo {
  grid-row: 3;
  width: 160px;
  height: 200px;
  margin-bottom: 24px;
  border-radius: 0;
}

.tpl-magazine .pf-initials { font-size: 3.5rem; }

.tpl-magazine .pf-bio {
  grid-row: 4;
  font-size: 1.5rem;
  font-style: italic;
  line-height: 1.4;
}

.tpl-magazine .pf-bio::before {
  content: "\201C";
  display: block;
  height: 36px;
  font-size: 4.5rem;
  font-style: normal;
  line-height: 1;
  color: var(--accent);
}

.tpl-magazine .pf-main {
  columns: 2 230px;
  column-gap: 40px;
  column-rule: 1px solid var(--border);
}

.tpl-magazine .pf-main:empty { display: none; }

.tpl-magazine .pf-main > section { margin-bottom: 32px; }

.tpl-magazine .pf-main > section:last-child { margin-bottom: 0; }

.tpl-magazine .pf-heading {
  padding: 8px 0 0;
  font-size: 1.625rem;
  border: 0;
  border-top: 3px solid var(--accent);
  break-after: avoid;
}

.tpl-magazine .pf-item-title { font-size: 1.25rem; }

.tpl-magazine .pf-project-grid { display: block; }

.tpl-magazine .pf-project {
  margin-bottom: 20px;
  padding: 0;
  background: none;
  border: 0;
  border-radius: 0;
}

.tpl-magazine .pf-project:last-child { margin-bottom: 0; }

.tpl-magazine .pf-project,
.tpl-magazine .pf-education-item,
.tpl-magazine .pf-skills,
.tpl-magazine .pf-contact { break-inside: avoid; }

.tpl-magazine .chip {
  background: none;
  border-color: var(--text);
  border-radius: 0;
}

.tpl-magazine .pf-contact-list { flex-direction: column; }

@container (min-width: 520px) {
  .tpl-magazine .pf-cover { grid-template-columns: auto minmax(0, 1fr); }

  .tpl-magazine .pf-title,
  .tpl-magazine .pf-name { grid-column: 1 / -1; }

  .tpl-magazine .pf-photo {
    grid-column: 1;
    margin: 0 32px 0 0;
  }

  .tpl-magazine .pf-bio {
    grid-row: 3;
    grid-column: 2;
    align-self: center;
  }
}
`
});
