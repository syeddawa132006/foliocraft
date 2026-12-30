/* Pastel Dream template. Its styles are in pastel.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "pastel",
  name: "Pastel Dream",
  category: "Creative",
  description: "Soft pink, lavender and mint blocks with very round corners.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "dream", name: "Dream", swatch: ["#FFDCE8", "#E6DEFA"], colors: {} },
    {
      id: "sherbet", name: "Sherbet", swatch: ["#FFE8CC", "#FFD9D2"],
      colors: {
        "--block-main": "#FFE8CC", "--block-second": "#FFF3B8", "--block-contact": "#FFD9D2",
        "--primary": "#9A3412", "--text": "#4E3324", "--text-muted": "#705444", "--accent": "#9A3412",
        "--bg": "#FFFDF9", "--border": "#F3DFC8"
      }
    },
    {
      id: "cloud", name: "Cloud", swatch: ["#D9E8FB", "#DDF4F7"],
      colors: {
        "--block-main": "#D9E8FB", "--block-second": "#DDF4F7", "--block-contact": "#E4E1FA",
        "--primary": "#1D4ED8", "--text": "#2C3E5C", "--text-muted": "#4F6080", "--accent": "#1D4ED8",
        "--bg": "#FBFDFF", "--border": "#D5E1F0"
      }
    }
  ],

  // An extra Google font, also added to the downloaded HTML file
  fontUrl: "https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&display=swap",

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const hero = addParts(createElement("div", "pf-hero"), [
      createPhoto(data.personal),
      createIntro(data.personal)
    ]);

    return addParts(createElement("div", "portfolio-body"), [
      hero,
      createSkills(data.skills),
      createContact(data.contact),
      createProjects(data.projects),
      createEducation(data.education)
    ]);
  },

  // Same rules as pastel.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-pastel {
  --block-contact: #FFDCE8;
  --block-main: #E6DEFA;
  --block-second: #D3F3E4;

  --primary: #7A3E9D;
  --text: #4A3B5C;
  --text-muted: #6B5A7E;
  --accent: #7A3E9D;
  --bg: #FFFBFE;
  --surface: #FFFFFF;
  --border: #E4D4EE;

  font-family: "Nunito", system-ui, sans-serif;
}

.tpl-pastel .portfolio-body {
  flex-flow: row wrap;
  gap: 20px;
  max-width: 920px;
  padding: 24px 20px;
}

.tpl-pastel .pf-hero,
.tpl-pastel .pf-skills,
.tpl-pastel .pf-contact,
.tpl-pastel .pf-projects,
.tpl-pastel .pf-education {
  flex: 1 1 100%;
  min-width: 0;
  padding: 28px 24px;
  border-radius: 32px;
}

.tpl-pastel .pf-skills,
.tpl-pastel .pf-contact { flex-basis: 240px; }

.tpl-pastel .pf-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  text-align: center;
  background: var(--block-main);
}

.tpl-pastel .pf-skills { background: var(--block-second); }

.tpl-pastel .pf-contact { background: var(--block-contact); }

.tpl-pastel .pf-projects { background: var(--block-main); }

.tpl-pastel .pf-education { background: var(--block-second); }

.tpl-pastel .pf-photo {
  flex-shrink: 0;
  width: 128px;
  height: 128px;
  border: 0;
  border-radius: 40px;
}

.tpl-pastel .pf-initials {
  font-size: 2.25rem;
  color: var(--accent);
}

.tpl-pastel .pf-name {
  font-size: 2.25rem;
  font-weight: 800;
}

.tpl-pastel .pf-heading {
  padding: 0;
  font-size: 1.25rem;
  font-weight: 800;
  border: 0;
}

.tpl-pastel .chip {
  color: var(--text);
  background: var(--surface);
  border: 0;
  border-radius: 999px;
}

.tpl-pastel .pf-project-grid {
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
}

.tpl-pastel .pf-project {
  padding: 20px;
  border: 0;
  border-radius: 24px;
}

.tpl-pastel .pf-education {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.tpl-pastel .pf-education .pf-heading {
  flex: 1 1 100%;
  margin: 0;
}

.tpl-pastel .pf-education-item {
  flex: 1 1 220px;
  min-width: 0;
  margin: 0;
  padding: 16px 20px;
  background: var(--surface);
  border-radius: 24px;
}

@container (min-width: 520px) {
  .tpl-pastel .pf-hero {
    flex-direction: row-reverse;
    padding: 40px;
    text-align: left;
  }

  .tpl-pastel .pf-intro {
    flex: 1;
    min-width: 0;
  }
}

@media print {
  .tpl-pastel .pf-hero,
  .tpl-pastel .pf-skills,
  .tpl-pastel .pf-contact { break-inside: avoid; }
}
`
});
