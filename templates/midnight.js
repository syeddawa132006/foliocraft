/* Midnight Gold template. Its styles are in midnight.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "midnight",
  name: "Midnight Gold",
  category: "Minimal",
  description: "A black page in a thin metallic frame, with plenty of empty space.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "gold", name: "Gold", swatch: ["#D4AF37", "#0B0B0C"], colors: {} },
    {
      id: "silver", name: "Silver", swatch: ["#C9D1DB", "#0A0C10"],
      colors: {
        "--primary": "#C9D1DB", "--text": "#F1F4F8", "--text-muted": "#9AA5B3", "--accent": "#C9D1DB",
        "--bg": "#0A0C10", "--surface": "#13161C", "--border": "#C9D1DB"
      }
    },
    {
      id: "rose-gold", name: "Rose gold", swatch: ["#E5A99A", "#0F0B0B"],
      colors: {
        "--primary": "#E5A99A", "--text": "#F7ECE8", "--text-muted": "#B9A09A", "--accent": "#E5A99A",
        "--bg": "#0F0B0B", "--surface": "#191313", "--border": "#E5A99A"
      }
    }
  ],
  theme: "dark",

  // An extra Google font, also added to the downloaded HTML file
  fontUrl: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&display=swap",

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    return addParts(createElement("div", "portfolio-body"), [
      createPhoto(data.personal),
      createIntro(data.personal),
      createSkills(data.skills),
      createProjects(data.projects),
      createEducation(data.education),
      createContact(data.contact)
    ]);
  },

  // Same rules as midnight.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-midnight {
  --primary: #D4AF37;
  --text: #F2EDE1;
  --text-muted: #B0A68F;
  --accent: #D4AF37;
  --bg: #0B0B0C;
  --surface: #141416;
  --border: #D4AF37;

  padding: 16px;
}

.tpl-midnight .portfolio-body {
  gap: 72px;
  max-width: none;
  margin: 0;
  padding: 72px max(20px, calc(50% - 300px));
  text-align: center;
  border: 1px solid var(--border);
}

.tpl-midnight .pf-name,
.tpl-midnight .pf-item-title,
.tpl-midnight .pf-initials {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-weight: 600;
}

.tpl-midnight .pf-photo {
  flex-shrink: 0;
  width: 128px;
  height: 128px;
  margin: 0 auto -40px;
}

.tpl-midnight .pf-initials {
  font-size: 2.5rem;
  color: var(--accent);
}

.tpl-midnight .pf-name {
  margin-bottom: 8px;
  font-size: 3rem;
  line-height: 1.1;
  color: var(--accent);
}

.tpl-midnight .pf-title { margin-bottom: 24px; }

.tpl-midnight .pf-heading {
  margin-bottom: 28px;
  padding: 0;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  border: 0;
}

.tpl-midnight .pf-heading::after {
  content: "";
  display: block;
  width: 40px;
  height: 1px;
  margin: 14px auto 0;
  background: var(--border);
}

.tpl-midnight .chip-list { justify-content: center; }

.tpl-midnight .chip {
  gap: 0;
  padding: 0;
  font-size: 1rem;
  background: none;
  border: 0;
}

.tpl-midnight .chip:not(:last-child)::after {
  content: "\00B7";
  margin-left: 8px;
  color: var(--accent);
}

.tpl-midnight .pf-project-grid {
  grid-template-columns: minmax(0, 1fr);
  gap: 40px;
}

.tpl-midnight .pf-project {
  padding: 0;
  background: none;
  border: 0;
  border-radius: 0;
}

.tpl-midnight .pf-item-title { font-size: 1.5rem; }

.tpl-midnight .pf-education-item { margin-bottom: 32px; }

.tpl-midnight .pf-education-item:last-child { margin-bottom: 0; }

.tpl-midnight .pf-contact-list { justify-content: center; }

@media screen {
  .tpl-midnight {
    display: flex;
    flex-direction: column;
  }

  .tpl-midnight .portfolio-body { flex: 1 0 auto; }

  body > .tpl-midnight { min-height: 100vh; }
}

@media print {
  .tpl-midnight .portfolio-body {
    gap: 48px;
    padding-top: 48px;
    padding-bottom: 48px;
  }

  .tpl-midnight .pf-photo { margin-bottom: -20px; }
}
`
});
