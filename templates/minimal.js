/* Minimal template. Its styles are in minimal.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "minimal",
  name: "Minimal",
  category: "Minimal",
  description: "Clean and simple, with everything in one column.",
  colors: ["#FFFFFF", "#111827", "#6B7280", "#2563EB"], // swatches in the gallery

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
