/* ==========================================================================
   template-registry.js - the list of all portfolio templates.

   TO ADD A TEMPLATE:
     1. Create templates/<id>.js   (calls registerTemplate, see minimal.js)
     2. Create templates/<id>.css  (every rule starts with .tpl-<id>)
     3. Add the id to TEMPLATE_IDS below
   The gallery, builder, preview page and downloads then all know about it.

   Load this file after preview.js, so that template styles come after the
   shared portfolio styles and can override them.
   ========================================================================== */

// The gallery shows templates in this order. The first one is the default.
const TEMPLATE_IDS = [
  "minimal", "modern", "dark",
  "ocean", "sunset", "forest", "royal",
  "neon", "pastel", "corporate", "pop",
  "glass", "timeline", "magazine", "midnight"
];

// Filled by registerTemplate(). A Map stores pairs: id -> template object.
const registeredTemplates = new Map();

// Adds a stylesheet to the page
function addStylesheet(address) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = address;
  document.head.appendChild(link);
}

// Each templates/<id>.js file calls this once with its template object
function registerTemplate(template) {
  registeredTemplates.set(template.id, template);
  if (template.fontUrl) addStylesheet(template.fontUrl); // an extra font, optional
}

// Returns all templates as a list, in the order of TEMPLATE_IDS
function getTemplates() {
  return TEMPLATE_IDS
    .map(function (id) { return registeredTemplates.get(id); })
    .filter(Boolean); // leave out a template whose file did not load
}

// Returns one template. An unknown id gives the default template, so an old or
// damaged saved value can never break a page.
function getTemplate(id) {
  return registeredTemplates.get(id) || registeredTemplates.get(TEMPLATE_IDS[0]);
}

// Returns one colour variant of a template. An unknown id, or "", gives the
// first variant, which uses the colours in the template's .css file.
function getVariant(template, variantId) {
  const found = template.variants.find(function (variant) {
    return variant.id === variantId;
  });
  return found || template.variants[0];
}

/* ---------- Loading the files ----------
   The browser loads these while the page opens. The "pageshow" event waits for
   them, so pages draw their first portfolio there. */

TEMPLATE_IDS.forEach(function (id) {
  addStylesheet("templates/" + id + ".css");

  const script = document.createElement("script");
  script.src = "templates/" + id + ".js";
  document.head.appendChild(script);
});

/* ---------- Styles for "Download HTML" ---------- */

// Removes comments and spaces, so only the real rules are compared
function simplifyCss(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, "");
}

// Gives the text of templates/<id>.css, to put inside the downloaded file.
// When the site is opened from disk (file://), browsers do not let JavaScript
// read a .css file, so we use the copy kept in the template's .js file.
// "async" because reading a file takes a moment: call it with "await".
async function getTemplateCss(id) {
  const template = getTemplate(id);
  if (location.protocol === "file:") return template.cssCopy;

  try {
    const response = await fetch("templates/" + template.id + ".css");
    if (!response.ok) return template.cssCopy;

    const css = await response.text();
    if (simplifyCss(css) !== simplifyCss(template.cssCopy)) {
      console.warn("templates/" + template.id + ".js: cssCopy is different from the .css file. Please update it.");
    }
    return css;
  } catch (error) {
    return template.cssCopy; // for example, the internet connection was lost
  }
}
