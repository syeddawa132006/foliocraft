/* Minimal template. Its styles are in minimal.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "minimal",
  name: "Minimal",
  category: "Minimal",
  description: "Clean and simple, with everything in one column.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "classic", name: "Classic", swatch: ["#111827", "#2563EB"], colors: {} },
    {
      id: "sage", name: "Sage", swatch: ["#1C2B22", "#166534"],
      colors: {
        "--primary": "#166534", "--text": "#1C2B22", "--text-muted": "#56655B",
        "--accent": "#166534", "--surface": "#F4F8F5", "--border": "#DCE7DF"
      }
    },
    {
      id: "rose", name: "Rose", swatch: ["#2A1519", "#BE123C"],
      colors: {
        "--primary": "#BE123C", "--text": "#2A1519", "--text-muted": "#70565B",
        "--accent": "#BE123C", "--surface": "#FDF5F6", "--border": "#F3DDE1"
      }
    }
  ],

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

  // Same rules as minimal.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-minimal .portfolio-body {
  gap: 56px;
  max-width: 640px;
  padding: 56px 32px;
}

.tpl-minimal .pf-photo {
  margin: 0 auto -32px;
}

.tpl-minimal .pf-intro { text-align: center; }

.tpl-minimal .pf-heading {
  padding: 0;
  border: 0;
}
`
});
