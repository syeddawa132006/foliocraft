/* ==========================================================================
   store.js - saves and loads the portfolio.
   There is no backend, so everything is one object in the browser's
   localStorage. localStorage only holds text, so we convert with JSON.
   ========================================================================== */

const DATA_KEY = "foliocraft-data";

// Returns a new, empty portfolio. It is a function (not one shared object) so
// that editing one copy can never change the defaults.
function getDefaultData() {
  return {
    template: "minimal",
    variant: "",    // colour variant of the template, "" = its first one
    personal: { name: "", title: "", bio: "", photoUrl: "" },
    skills: [],     // list of strings
    projects: [],   // list of { title, description, link }
    education: [],  // list of { degree, institute, year }
    contact: { email: "", phone: "", linkedin: "", github: "" }
  };
}

// Reads the portfolio. Always returns a complete object, even on the first
// visit or if the saved text is damaged, so pages never need to check.
function getData() {
  const defaults = getDefaultData();

  try {
    // On the first visit getItem gives null, so we use an empty object instead
    const saved = JSON.parse(localStorage.getItem(DATA_KEY)) || {};

    // "..." copies the fields: defaults first, then saved values on top
    return {
      template: saved.template || defaults.template,
      variant: saved.variant || defaults.variant,
      personal: { ...defaults.personal, ...saved.personal },
      skills: Array.isArray(saved.skills) ? saved.skills : [],
      projects: Array.isArray(saved.projects) ? saved.projects : [],
      education: Array.isArray(saved.education) ? saved.education : [],
      contact: { ...defaults.contact, ...saved.contact }
    };
  } catch (error) {
    console.error("Could not read the saved portfolio:", error);
    return defaults;
  }
}

// Saves the whole portfolio. Returns true if it worked, or false if it failed
// (for example storage is full), so the page can tell the user.
function saveData(data) {
  try {
    localStorage.setItem(DATA_KEY, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error("Could not save the portfolio:", error);
    return false;
  }
}

// Replaces one section and keeps the rest. Returns true or false like saveData.
// Example: updateSection("skills", ["HTML", "CSS"]);
function updateSection(name, value) {
  const data = getData();

  // Catch spelling mistakes such as "skill" instead of "skills"
  if (!(name in data)) {
    console.error("Unknown portfolio section:", name);
    return false;
  }

  data[name] = value;
  return saveData(data);
}

// Saves the template and its colour variant together. Everything the user typed
// stays the same. Returns true or false like saveData.
function saveTemplateChoice(templateId, variantId) {
  const data = getData();
  data.template = templateId;
  data.variant = variantId;
  return saveData(data);
}

/* ---------- Favourite templates ----------
   Kept apart from the portfolio, so Undo and Start over do not change them. */

const FAVOURITES_KEY = "foliocraft-favourites";

// Returns a list of template ids, for example ["ocean", "royal"]
function getFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVOURITES_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.error("Could not read the favourites:", error);
    return [];
  }
}

// Adds the template, or removes it if it is already a favourite.
// Returns true if it could be saved.
function toggleFavourite(templateId) {
  let favourites = getFavourites();

  if (favourites.includes(templateId)) {
    favourites = favourites.filter(function (id) { return id !== templateId; });
  } else {
    favourites.push(templateId);
  }

  try {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
    return true;
  } catch (error) {
    console.error("Could not save the favourites:", error);
    return false;
  }
}

// True if the user has filled in anything in the builder form
function hasFormData() {
  const data = getData();

  // Put all the single text fields in one list, then look for a filled one
  const texts = [...Object.values(data.personal), ...Object.values(data.contact)];
  const hasText = texts.some(function (text) {
    return text !== "";
  });

  return hasText || data.skills.length > 0 || data.projects.length > 0 || data.education.length > 0;
}

// Clears the portfolio and returns the empty one.
// To offer Undo, call getData() first and pass that copy to saveData() later.
function resetData() {
  const emptyData = getDefaultData();
  saveData(emptyData);
  return emptyData;
}
