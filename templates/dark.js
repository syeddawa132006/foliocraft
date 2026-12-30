/* Dark template. Its styles are in dark.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "dark",
  name: "Dark",
  category: "Developer",
  description: "Light text on a dark background.",
  colors: ["#111827", "#1F2937", "#F9FAFB", "#60A5FA"], // swatches in the gallery
  theme: "dark", // use the dark colour variables (without this line: light)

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

  // Same rules as dark.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-dark .pf-photo { margin-bottom: -12px; }
`
});
