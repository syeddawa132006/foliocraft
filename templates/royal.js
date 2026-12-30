/* Royal template. Its styles are in royal.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "royal",
  name: "Royal",
  category: "Professional",
  description: "Deep purple and gold with serif headings, like a formal CV.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "purple", name: "Purple", swatch: ["#2E1A47", "#E3C16F"], colors: {} },
    {
      id: "emerald", name: "Emerald", swatch: ["#0F3D2E", "#E3C16F"],
      colors: {
        "--header-bg": "#0F3D2E",
        "--primary": "#0F3D2E", "--text": "#1B2B24", "--text-muted": "#56655B", "--accent": "#166534",
        "--bg": "#FDFEFB", "--surface": "#F3F7F1"
      }
    },
    {
      id: "burgundy", name: "Burgundy", swatch: ["#4A1020", "#E8C98A"],
      colors: {
        "--header-bg": "#4A1020", "--header-gold": "#E8C98A",
        "--primary": "#4A1020", "--text": "#2E1A1F", "--text-muted": "#70565B", "--accent": "#8B1E3F",
        "--bg": "#FFFCFA", "--surface": "#FAF3F0", "--border": "#DDC49A"
      }
    }
  ],

  // An extra Google font, also added to the downloaded HTML file
  fontUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap",

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const header = addParts(createElement("div", "pf-header"), [
      createPhoto(data.personal),
      createIntro(data.personal)
    ]);

    const main = addParts(createElement("div", "pf-main"), [
      createEducation(data.education),
      createProjects(data.projects),
      createSkills(data.skills),
      createContact(data.contact)
    ]);

    return addParts(createElement("div", "portfolio-body"), [header, main]);
  },

  // Same rules as royal.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-royal {
  --header-bg: #2E1A47;
  --header-gold: #E3C16F;

  --primary: #2E1A47;
  --text: #2B2038;
  --text-muted: #665A75;
  --accent: #5B2A91;
  --bg: #FFFDF8;
  --surface: #FAF6EE;
  --border: #D9C48F;
}

.tpl-royal .portfolio-body {
  gap: 0;
  max-width: none;
  padding: 0;
}

.tpl-royal .pf-name,
.tpl-royal .pf-heading,
.tpl-royal .pf-item-title,
.tpl-royal .pf-initials { font-family: "Playfair Display", Georgia, serif; }

.tpl-royal .pf-header {
  --text: #FFFFFF;
  --text-muted: var(--header-gold);
  --surface: var(--header-bg);
  --border: var(--header-gold);

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  padding: 48px 24px;
  text-align: center;
  color: var(--text);
  background: var(--header-bg);
  border-bottom: 4px double var(--border);
}

.tpl-royal .pf-photo {
  flex-shrink: 0;
  width: 112px;
  height: 112px;
  outline: 1px solid var(--border);
  outline-offset: 5px;
}

.tpl-royal .pf-intro { max-width: 640px; }

.tpl-royal .pf-name { font-size: 2.5rem; }

.tpl-royal .pf-title { letter-spacing: 0.08em; }

.tpl-royal .pf-main {
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;
  max-width: 880px;
  margin: 0 auto;
  padding: 40px 24px;
}

.tpl-royal .pf-main > section + section {
  padding-top: 32px;
  border-top: 1px solid var(--border);
}

.tpl-royal .pf-heading {
  padding: 0;
  font-size: 1.375rem;
  color: var(--accent);
  border: 0;
}

.tpl-royal .chip {
  background: none;
  border-radius: 2px;
}

.tpl-royal .pf-project-grid { grid-template-columns: minmax(0, 1fr); }

.tpl-royal .pf-project {
  padding: 0;
  background: none;
  border: 0;
  border-radius: 0;
}

.tpl-royal .pf-project + .pf-project {
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.tpl-royal .pf-item-title { font-size: 1.125rem; }

.tpl-royal .pf-education-item:last-child { margin-bottom: 0; }

@container (min-width: 520px) {
  .tpl-royal .pf-main > section {
    display: grid;
    grid-template-columns: 140px minmax(0, 1fr);
    column-gap: 32px;
  }

  .tpl-royal .pf-main > section > * { grid-column: 2; }

  .tpl-royal .pf-main > section > .pf-heading { grid-column: 1; }
}
`
});
