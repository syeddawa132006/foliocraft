/* Dark template. Its styles are in dark.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "dark",
  name: "Dark",
  category: "Developer",
  description: "Light text on a dark background.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the dark colours of the site.
  variants: [
    { id: "slate", name: "Slate", swatch: ["#111827", "#60A5FA"], colors: {} },
    {
      id: "emerald", name: "Emerald", swatch: ["#0B1512", "#34D399"],
      colors: {
        "--primary": "#34D399", "--text": "#ECFDF5", "--text-muted": "#9DB8AC", "--accent": "#34D399",
        "--bg": "#0B1512", "--surface": "#13231D", "--border": "#29443A"
      }
    },
    {
      id: "violet", name: "Violet", swatch: ["#17101F", "#C084FC"],
      colors: {
        "--primary": "#C084FC", "--text": "#F7F2FC", "--text-muted": "#B5A6C6", "--accent": "#C084FC",
        "--bg": "#17101F", "--surface": "#241A30", "--border": "#43325A"
      }
    }
  ],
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
