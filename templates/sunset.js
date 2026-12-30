/* Sunset Glow template. Its styles are in sunset.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "sunset",
  name: "Sunset Glow",
  category: "Colorful",
  description: "A warm orange-to-pink banner with your photo in the centre.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "sunset", name: "Sunset", swatch: ["#FB923C", "#EC4899"], colors: {} },
    {
      id: "peach", name: "Peach", swatch: ["#FDA4AF", "#FDBA74"],
      colors: {
        "--banner-start": "#FDA4AF", "--banner-end": "#FDBA74",
        "--primary": "#4C0519", "--text": "#4C0519", "--text-muted": "#7F4450", "--accent": "#BE123C",
        "--bg": "#FFF5F5", "--border": "#FECDD3"
      }
    },
    {
      id: "dusk", name: "Dusk", swatch: ["#7C3AED", "#EC4899"],
      colors: {
        "--banner-start": "#7C3AED", "--banner-end": "#EC4899",
        "--primary": "#2E1065", "--text": "#2E1065", "--text-muted": "#5F4B7D", "--accent": "#7E22CE",
        "--bg": "#FAF5FF", "--border": "#E9D5FF"
      }
    }
  ],

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const banner = createElement("div", "pf-banner"); // only decoration

    const main = addParts(createElement("div", "pf-main"), [
      createPhoto(data.personal),
      createIntro(data.personal),
      createSkills(data.skills),
      createProjects(data.projects),
      createEducation(data.education),
      createContact(data.contact)
    ]);

    return addParts(createElement("div", "portfolio-body"), [banner, main]);
  },

  // Same rules as sunset.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-sunset {
  --banner-start: #FB923C;
  --banner-end: #EC4899;

  --primary: #431407;
  --text: #431407;
  --text-muted: #7C4A32;
  --accent: #C8372D;
  --bg: #FFF7ED;
  --surface: #FFFFFF;
  --border: #FED7AA;
}

.tpl-sunset .portfolio-body {
  gap: 0;
  max-width: none;
  padding: 0;
}

.tpl-sunset .pf-banner {
  height: 150px;
  background: linear-gradient(100deg, var(--banner-start), var(--banner-end));
}

.tpl-sunset .pf-main {
  display: flex;
  flex-direction: column;
  gap: 40px;
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  padding: 0 24px 48px;
}

.tpl-sunset .pf-photo {
  position: relative;
  flex-shrink: 0;
  width: 136px;
  height: 136px;
  margin: -68px auto -24px;
  border: 6px solid #FFFFFF;
}

.tpl-sunset .pf-initials {
  font-size: 2.25rem;
  color: var(--text);
  background: var(--border);
}

.tpl-sunset .pf-intro { text-align: center; }

.tpl-sunset .pf-intro:first-child { padding-top: 40px; }

.tpl-sunset .pf-name { font-size: 2.125rem; }

.tpl-sunset .pf-heading {
  margin-bottom: 16px;
  padding: 0;
  font-size: 1.25rem;
  text-align: center;
  color: var(--accent);
  border: 0;
}

.tpl-sunset .chip-list,
.tpl-sunset .pf-contact-list { justify-content: center; }

.tpl-sunset .chip {
  background: var(--surface);
  border-radius: 999px;
}

.tpl-sunset .pf-project-grid { grid-template-columns: minmax(0, 1fr); }

.tpl-sunset .pf-project {
  padding: 20px 24px;
  border-left: 6px solid var(--banner-start);
}

.tpl-sunset .pf-education-item {
  position: relative;
  max-width: 440px;
  margin: 0 auto;
  padding: 0 0 24px 24px;
  border-left: 2px solid var(--border);
}

.tpl-sunset .pf-education-item:last-child { padding-bottom: 0; }

.tpl-sunset .pf-education-item::before {
  content: "";
  position: absolute;
  top: 6px;
  left: -7px;
  width: 12px;
  height: 12px;
  background: var(--accent);
  border-radius: 50%;
}
`
});
