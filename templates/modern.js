/* Modern template. Its styles are in modern.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "modern",
  name: "Modern",
  category: "Professional",
  description: "Photo and contact on the side, your work on the right.",

  // Colour variants. "swatch" is the round button, "colors" are the CSS
  // variables to replace. The first variant uses the colours of the .css file.
  variants: [
    { id: "blue", name: "Blue", swatch: ["#F9FAFB", "#2563EB"], colors: {} },
    {
      id: "teal", name: "Teal", swatch: ["#EFF8F6", "#0F766E"],
      colors: {
        "--primary": "#0F766E", "--text": "#17302E", "--text-muted": "#4F6663",
        "--accent": "#0F766E", "--surface": "#EFF8F6", "--border": "#D0E6E2"
      }
    },
    {
      id: "plum", name: "Plum", swatch: ["#F8F4FC", "#7E22CE"],
      colors: {
        "--primary": "#7E22CE", "--text": "#2B1B3A", "--text-muted": "#675A75",
        "--accent": "#7E22CE", "--surface": "#F8F4FC", "--border": "#E5DAF0"
      }
    }
  ],

  // Returns the portfolio as one element. Empty sections are left out.
  render: function (data) {
    const sidebar = addParts(createElement("div", "pf-sidebar"), [
      createPhoto(data.personal),
      createContact(data.contact)
    ]);

    const content = addParts(createElement("div", "pf-content"), [
      createIntro(data.personal),
      createSkills(data.skills),
      createProjects(data.projects),
      createEducation(data.education)
    ]);

    return addParts(createElement("div", "portfolio-body"), [sidebar, content]);
  },

  // Same rules as modern.css. Only used by "Download HTML" when the site is
  // opened from disk. Change one, change both.
  cssCopy: String.raw`
.tpl-modern .pf-sidebar,
.tpl-modern .pf-content { display: contents; }

.tpl-modern .pf-contact { order: 1; }

@container (min-width: 440px) {
  .tpl-modern .portfolio-body {
    display: grid;
    grid-template-columns: 170px minmax(0, 1fr);
    gap: 0;
    max-width: none;
    min-height: 480px;
    padding: 0;
  }

  .tpl-modern .pf-sidebar,
  .tpl-modern .pf-content {
    display: flex;
    flex-direction: column;
    gap: 32px;
    padding: 32px 20px;
  }

  .tpl-modern .pf-sidebar {
    background: var(--surface);
    border-right: 1px solid var(--border);
  }

  .tpl-modern .pf-contact-list { flex-direction: column; }
}

@container (min-width: 900px) {
  .tpl-modern .portfolio-body { grid-template-columns: 280px minmax(0, 1fr); }

  .tpl-modern .pf-sidebar { padding: 48px 32px; }

  .tpl-modern .pf-content {
    max-width: 960px;
    padding: 48px;
  }
}

@media screen {
  body > .tpl-modern .portfolio-body { min-height: 100vh; }
}
`
});
