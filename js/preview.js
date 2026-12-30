/* ==========================================================================
   preview.js - draws the finished portfolio.
   Pages call renderPreview(data, container). It asks the chosen template in
   templates/<id>.js to arrange the parts, which are made by the create...()
   functions below.
   Load validation.js and portfolio-css.js before this file, and
   template-registry.js after it.
   ========================================================================== */

// Add the portfolio styles to this page
const portfolioStyle = document.createElement("style");
portfolioStyle.textContent = PORTFOLIO_CSS;
document.head.appendChild(portfolioStyle);

// Photo addresses that did not load, so we do not keep trying them
const brokenPhotos = new Set();

/* ---------- Small helpers ---------- */

// Creates an element with a class and text. textContent (not innerHTML) means
// anything the user typed is shown as text and never run as code.
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

// Shows the user's text, or a soft grey placeholder if there is none yet
function createText(tag, className, text, placeholder) {
  if (text) return createElement(tag, className, text);
  return createElement(tag, className + " placeholder", placeholder);
}

// Creates a link that opens in a new tab, so the user does not lose their page
function createLink(text, address) {
  const link = createElement("a", "", text);
  link.href = address;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

// Unfinished values are saved too, so check before using them. This also
// blocks unsafe addresses, because a link must start with http:// or https://
function isFilledAndValid(rule, value) {
  return value !== "" && getErrorMessage(rule, value) === "";
}

// Creates a section with a heading
function createSection(className, title) {
  const section = createElement("section", className);
  section.appendChild(createElement("h3", "pf-heading", title));
  return section;
}

/* ---------- Parts of the portfolio ----------
   Each function returns an element, or null if the section is empty. */

// The photo, or a circle with the user's initials if there is no photo
function createPhoto(personal) {
  const url = personal.photoUrl;

  if (isFilledAndValid("link", url) && !brokenPhotos.has(url)) {
    const photo = createElement("img", "pf-photo");
    photo.src = url;
    photo.addEventListener("error", function () {
      brokenPhotos.add(url);
      photo.replaceWith(createInitials(personal.name));
    });
    photo.alt = personal.name ? "Photo of " + personal.name : "Profile photo";
    return photo;
  }

  return createInitials(personal.name);
}

// "Sara Ahmed" becomes "SA"
function createInitials(fullName) {
  const initials = fullName
    .split(/\s+/) // one or more spaces
    .slice(0, 2)
    .map(function (word) { return word.charAt(0).toUpperCase(); })
    .join("");

  const circle = createElement("div", "pf-photo pf-initials", initials);
  circle.setAttribute("aria-hidden", "true"); // the name is written next to it
  return circle;
}

function createIntro(personal) {
  const intro = createElement("header", "pf-intro");
  intro.append(
    createText("h2", "pf-name", personal.name, "Your name"),
    createText("p", "pf-title", personal.title, "Your title"),
    createText("p", "pf-bio", personal.bio, "A few words about you")
  );
  return intro;
}

function createSkills(skills) {
  if (skills.length === 0) return null;

  const section = createSection("pf-skills", "Skills");
  const list = createElement("div", "chip-list");
  skills.forEach(function (skill) {
    list.appendChild(createElement("span", "chip", skill));
  });
  section.appendChild(list);
  return section;
}

function createProjects(projects) {
  if (projects.length === 0) return null;

  const section = createSection("pf-projects", "Projects");
  const grid = createElement("div", "pf-project-grid");

  projects.forEach(function (project) {
    const card = createElement("article", "card pf-project");
    card.appendChild(createText("h4", "pf-item-title", project.title, "Project name"));
    if (project.description) {
      card.appendChild(createElement("p", "pf-description", project.description));
    }
    if (isFilledAndValid("link", project.link)) {
      card.appendChild(createLink("View project", project.link));
    }
    grid.appendChild(card);
  });

  section.appendChild(grid);
  return section;
}

function createEducation(education) {
  if (education.length === 0) return null;

  const section = createSection("pf-education", "Education");
  education.forEach(function (item) {
    const entry = createElement("div", "pf-education-item");
    entry.append(
      createText("h4", "pf-item-title", item.degree, "Your degree"),
      createText("p", "", item.institute, "Your school")
    );
    if (item.year) entry.appendChild(createElement("p", "pf-year", item.year));
    section.appendChild(entry);
  });
  return section;
}

function createContact(contact) {
  const links = [];

  if (isFilledAndValid("email", contact.email)) {
    links.push(createLink(contact.email, "mailto:" + contact.email));
  }
  if (isFilledAndValid("phone", contact.phone)) {
    links.push(createLink(contact.phone, "tel:" + contact.phone));
  }
  if (isFilledAndValid("link", contact.linkedin)) {
    links.push(createLink("LinkedIn", contact.linkedin));
  }
  if (isFilledAndValid("link", contact.github)) {
    links.push(createLink("GitHub", contact.github));
  }

  if (links.length === 0) return null;

  const section = createSection("pf-contact", "Contact");
  const list = createElement("ul", "pf-contact-list");
  links.forEach(function (link) {
    const item = createElement("li");
    item.appendChild(link);
    list.appendChild(item);
  });
  section.appendChild(list);
  return section;
}

/* ---------- Putting it together ---------- */

// Puts parts inside a box, leaving out empty sections (null). Templates use it.
function addParts(box, parts) {
  parts.forEach(function (part) {
    if (part !== null) box.appendChild(part);
  });
  return box;
}

// If the photo has not changed, keep the image that is already on the page, so
// it does not flicker while the user types
function keepOldPhoto(portfolio, container) {
  const oldPhoto = container.querySelector("img.pf-photo");
  const newPhoto = portfolio.querySelector("img.pf-photo");

  if (oldPhoto && newPhoto && oldPhoto.getAttribute("src") === newPhoto.getAttribute("src")) {
    oldPhoto.alt = newPhoto.alt;
    oldPhoto.className = newPhoto.className;
    newPhoto.replaceWith(oldPhoto);
  }
}

// Draws the whole portfolio inside container, replacing what was there.
//   data      - the portfolio object from getData()
//   container - the element to draw in
function renderPreview(data, container) {
  const template = getTemplate(data.template);
  if (!template) return; // files still loading: "pageshow" will draw it soon

  // The class tpl-<id> switches on the styles in templates/<id>.css.
  // data-theme gives the portfolio its own colours, separate from the website's.
  const portfolio = createElement("div", "portfolio tpl-" + template.id);
  portfolio.setAttribute("data-theme", template.theme || "light");
  portfolio.appendChild(template.render(data));

  // A colour variant only replaces the values of some CSS variables. They are
  // written on the element itself, so the downloaded file has them too.
  const variant = getVariant(template, data.variant);
  Object.entries(variant.colors).forEach(function ([name, value]) {
    portfolio.style.setProperty(name, value);
  });

  keepOldPhoto(portfolio, container);
  container.replaceChildren(portfolio); // swap old for new in one go
}
