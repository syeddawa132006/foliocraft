/* ==========================================================================
   strength.js - works out how complete the portfolio is.
   Uses isFilledAndValid() from preview.js.
   ========================================================================== */

// Returns { percent, hint }, for example { percent: 70, hint: "add a project" }.
// The points add up to 100. Photo and phone are optional, so they do not count.
function getStrength(data) {
  const checks = [
    { points: 15, done: data.personal.name !== "", hint: "add your name" },
    { points: 10, done: data.personal.title !== "", hint: "add your title" },
    { points: 15, done: data.personal.bio !== "", hint: "write a few words about you" },
    { points: 15, done: data.skills.length > 0, hint: "add a skill" },
    { points: 20, done: data.projects.length > 0, hint: "add a project" },
    { points: 10, done: data.education.length > 0, hint: "add your education" },
    { points: 10, done: isFilledAndValid("email", data.contact.email), hint: "add your email" },
    {
      points: 5,
      done: isFilledAndValid("link", data.contact.linkedin) || isFilledAndValid("link", data.contact.github),
      hint: "add your LinkedIn or GitHub link"
    }
  ];

  let percent = 0;
  let hint = "";

  checks.forEach(function (check) {
    if (check.done) {
      percent += check.points;
    } else if (hint === "") {
      hint = check.hint; // only the first missing thing, in form order
    }
  });

  return { percent: percent, hint: hint || "ready to preview" };
}
