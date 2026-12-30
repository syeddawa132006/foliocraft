/* Glass template. Its styles are in glass.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "glass",
  name: "Glass",
  category: "Creative",
  description: "Frosted glass cards floating on a soft, colourful background.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "aurora", name: "Aurora", swatch: ["#F472B6", "#8B5CF6"], colors: {} },
    {
      id: "sunrise", name: "Sunrise", swatch: ["#FB7185", "#FDE047"],
      colors: {
        "--blob-1": "#FB7185", "--blob-2": "#FDE047", "--blob-3": "#FDBA74", "--blob-4": "#F472B6",
        "--primary": "#9F1239", "--text": "#3B1220", "--text-muted": "#5F3A45", "--accent": "#9F1239",
        "--bg": "#FED7AA"
      }
    },
    {
      id: "lagoon", name: "Lagoon", swatch: ["#2DD4BF", "#3B82F6"],
      colors: {
        "--blob-1": "#2DD4BF", "--blob-2": "#60A5FA", "--blob-3": "#A7F3D0", "--blob-4": "#3B82F6",
        "--primary": "#1E3A8A", "--text": "#0F2A43", "--text-muted": "#33506B", "--accent": "#1E3A8A",
        "--bg": "#BAE6FD"
      }
    }
  ],

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const profile = addParts(createElement("div", "pf-profile"), [
      createPhoto(data.personal),
      createIntro(data.personal)
    ]);

    const left = addParts(createElement("div", "pf-left"), [
      profile,
      createSkills(data.skills),
      createContact(data.contact)
    ]);

    const right = addParts(createElement("div", "pf-right"), [
      createProjects(data.projects),
      createEducation(data.education)
    ]);

    return addParts(createElement("div", "portfolio-body"), [left, right]);
  },

  // Same rules as glass.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-glass {
  --glass: rgba(255, 255, 255, 0.68);

  --blob-1: #F472B6;
  --blob-2: #22D3EE;
  --blob-3: #FDBA74;
  --blob-4: #8B5CF6;

  --primary: #4C1D95;
  --text: #1E1B3A;
  --text-muted: #3F3B5C;
  --accent: #4C1D95;
  --bg: #C4B5FD;
  --surface: #FFFFFF;
  --border: #FFFFFF;

  background:
    radial-gradient(circle at 10% 5%, var(--blob-1), transparent 45%),
    radial-gradient(circle at 95% 15%, var(--blob-2), transparent 45%),
    radial-gradient(circle at 15% 85%, var(--blob-3), transparent 45%),
    radial-gradient(circle at 90% 90%, var(--blob-4), transparent 50%),
    var(--bg);
}

.tpl-glass .portfolio-body {
  flex-flow: row wrap;
  align-items: flex-start;
  gap: 20px;
  max-width: 1040px;
}

.tpl-glass .pf-left,
.tpl-glass .pf-right {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.tpl-glass .pf-left { flex: 1 1 220px; }

.tpl-glass .pf-right { flex: 2 1 300px; }

.tpl-glass .pf-right:empty { display: none; }

.tpl-glass .pf-profile,
.tpl-glass .pf-skills,
.tpl-glass .pf-contact,
.tpl-glass .pf-projects,
.tpl-glass .pf-education {
  padding: 24px;
  background: var(--glass);
  border: 1px solid var(--border);
  border-radius: 20px;
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
}

.tpl-glass .pf-photo {
  width: 112px;
  height: 112px;
  margin-bottom: 16px;
  border: 3px solid var(--border);
}

.tpl-glass .pf-initials { color: var(--accent); }

.tpl-glass .pf-heading {
  padding: 0;
  border: 0;
}

.tpl-glass .chip,
.tpl-glass .pf-project {
  background: var(--glass);
  border-color: var(--border);
}

.tpl-glass .chip { border-radius: 999px; }

.tpl-glass .pf-education-item:last-child { margin-bottom: 0; }

.tpl-glass .pf-contact-list { flex-direction: column; }

@media screen {
  body > .tpl-glass { min-height: 100vh; }
}

@media print {
  .tpl-glass { --glass: rgba(255, 255, 255, 0.82); }

  .tpl-glass .pf-profile,
  .tpl-glass .pf-skills,
  .tpl-glass .pf-contact,
  .tpl-glass .pf-projects,
  .tpl-glass .pf-education {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .tpl-glass .pf-profile,
  .tpl-glass .pf-skills,
  .tpl-glass .pf-contact { break-inside: avoid; }
}
`
});
