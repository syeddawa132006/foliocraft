/* Pastel Dream template. Its styles are in pastel.css.
   The create...() and addParts() helpers come from js/preview.js. */

registerTemplate({
  id: "pastel",
  name: "Pastel Dream",
  category: "Creative",
  description: "Soft pink, lavender and mint blocks with very round corners.",
  colors: ["#FFDCE8", "#E6DEFA", "#D3F3E4", "#7A3E9D"], // swatches in the gallery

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
  --pastel-pink: #FFDCE8;
  --pastel-lavender: #E6DEFA;
  --pastel-mint: #D3F3E4;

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
  background: var(--pastel-lavender);
}

.tpl-pastel .pf-skills { background: var(--pastel-mint); }

.tpl-pastel .pf-contact { background: var(--pastel-pink); }

.tpl-pastel .pf-projects { background: var(--pastel-lavender); }

.tpl-pastel .pf-education { background: var(--pastel-mint); }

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
