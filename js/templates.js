/* ==========================================================================
   templates.js - the template gallery on templates.html.
   Uses template-registry.js (the templates), preview.js (renderPreview),
   variant-swatches.js (colour buttons), sample-data.js, store.js (saved data
   and favourites) and ui.js (toasts).

   1. Drawing templates   2. Cards   3. Filter and search   4. Favourites
   5. Selected template   6. Preview dialog   7. Surprise me   8. Start up
   ========================================================================== */

const FAVOURITES = "Favourites"; // a filter, but not a category of a template
const FILTERS = ["All", FAVOURITES, "Professional", "Creative", "Colorful", "Developer", "Minimal"];

// Thumbnails are drawn at this width (like a small desktop page), then shrunk.
// Must match the width of .thumb-page in style.css.
const THUMB_PAGE_WIDTH = 800;

const grid = document.getElementById("template-grid");
const filterBox = document.getElementById("category-filters");
const searchInput = document.getElementById("template-search");
const emptyMessage = document.getElementById("gallery-empty");
const myDataToggle = document.getElementById("use-my-data");

const dialog = document.getElementById("template-dialog");
const dialogStage = document.getElementById("dialog-stage");
const useButton = document.getElementById("dialog-use");

let chosenFilter = "All";
let openTemplate = null; // the template shown in the dialog

// The variant each card is showing now, for example { ocean: "night" }.
// Trying colours here saves nothing: only "Use this template" does.
const shownVariants = {};

/* 1. DRAWING TEMPLATES ------------------------------------------------------- */

// Draws a template with the user's own details or with the sample student.
// This only reads the details, it never changes them.
function drawTemplate(template, container) {
  const details = myDataToggle.checked ? getData() : SAMPLE_DATA;
  renderPreview({
    ...details,
    template: template.id,
    variant: shownVariants[template.id]
  }, container);
}

function getCard(template) {
  return grid.querySelector('[data-template="' + template.id + '"]');
}

function drawCard(template) {
  const card = getCard(template);
  drawTemplate(template, card.querySelector(".thumb-page"));
  markChosenSwatch(card.querySelector(".swatches"), template, shownVariants[template.id]);
}

function drawAllCards() {
  getTemplates().forEach(drawCard);
}

// Shows another colour variant on the card
function showVariant(template, variantId) {
  shownVariants[template.id] = variantId;
  drawCard(template);
}

// "Preview with my data" needs some data. Without it, the switch is turned off
// and a short text explains why.
function updateMyDataToggle() {
  const hasData = hasFormData();
  myDataToggle.disabled = !hasData;
  if (!hasData) myDataToggle.checked = false;
  document.getElementById("my-data-hint").hidden = hasData;
}

myDataToggle.addEventListener("change", drawAllCards);

/* 2. CARDS ------------------------------------------------------------------ */

function createTemplateCard(template) {
  const card = createElement("li", "card template-card");
  card.dataset.template = template.id;

  // "inert" means the links inside the tiny page cannot be clicked or focused
  const thumb = createElement("div", "thumb");
  thumb.inert = true;
  thumb.setAttribute("aria-hidden", "true");
  thumb.appendChild(createElement("div", "thumb-page")); // filled by drawCard()

  // A real <button>, so Tab, Enter and Space work by themselves. CSS stretches
  // it over the whole card, so a click anywhere on the card opens the preview.
  const heading = createElement("h2", "template-name");
  const button = createElement("button", "template-open", template.name);
  button.type = "button";
  button.addEventListener("click", function () {
    openPreview(template);
  });
  heading.appendChild(button);

  const heart = createElement("button", "heart-button");
  heart.type = "button";
  heart.setAttribute("aria-label", "Favourite " + template.name);
  heart.addEventListener("click", function () {
    changeFavourite(template);
  });

  const top = createElement("div", "template-top");
  top.append(heading, heart);

  const details = createElement("div", "template-details");
  details.append(
    createVariantSwatches(template, shownVariants[template.id], function (variantId) {
      showVariant(template, variantId);
    }),
    createElement("span", "template-tag", template.category)
  );

  const badge = createElement("span", "template-badge", "✓ Selected");
  badge.hidden = true;

  card.append(thumb, top, createElement("p", "template-text", template.description), details, badge);
  return card;
}

// Shrinks the thumbnails to fit their cards. All cards have the same width, so
// measuring one visible card is enough. CSS uses --thumb-scale.
function updateThumbScale() {
  const card = grid.querySelector(".template-card:not([hidden])");
  if (!card) return;
  const width = card.querySelector(".thumb").clientWidth;
  grid.style.setProperty("--thumb-scale", width / THUMB_PAGE_WIDTH);
}

/* 3. FILTER AND SEARCH ------------------------------------------------------ */

function createFilters() {
  FILTERS.forEach(function (filter) {
    const chip = createElement("button", "chip", filter);
    chip.type = "button";
    chip.dataset.filter = filter;
    chip.addEventListener("click", function () {
      chosenFilter = filter;
      updateGallery();
    });
    filterBox.appendChild(chip);
  });
}

function matchesFilter(template) {
  if (chosenFilter === "All") return true;
  if (chosenFilter === FAVOURITES) return getFavourites().includes(template.id);
  return template.category === chosenFilter;
}

// Shows only the cards that match both the filter and the search text
function updateGallery() {
  const searchText = searchInput.value.trim().toLowerCase();
  let shownCount = 0;

  Array.from(grid.children).forEach(function (card) {
    const template = getTemplate(card.dataset.template);
    const isInSearch = template.name.toLowerCase().includes(searchText);

    card.hidden = !(matchesFilter(template) && isInSearch);
    if (!card.hidden) shownCount++;
  });

  Array.from(filterBox.children).forEach(function (chip) {
    const isChosen = chip.dataset.filter === chosenFilter;
    chip.classList.toggle("chip-selected", isChosen);
    chip.setAttribute("aria-pressed", String(isChosen));
  });

  // Screen readers read this line aloud when it changes (role="status")
  document.getElementById("gallery-count").textContent =
    "Showing " + shownCount + " of " + grid.children.length + " templates";

  // Say how to fix an empty list, not only that it is empty
  const hasNoFavourites = chosenFilter === FAVOURITES && getFavourites().length === 0;
  document.getElementById("gallery-empty-text").textContent = hasNoFavourites
    ? "No favourites yet. Click the heart on a template to add it here."
    : "No templates match. Try another name or category.";
  emptyMessage.hidden = shownCount > 0;
}

searchInput.addEventListener("input", updateGallery);

document.getElementById("clear-filters").addEventListener("click", function () {
  chosenFilter = "All";
  searchInput.value = "";
  updateGallery();
  searchInput.focus(); // this button is hidden now, so move focus somewhere useful
});

/* 4. FAVOURITES ------------------------------------------------------------- */

// Full heart = favourite, empty heart = not. The shape changes, not only the
// colour. "\uFE0E" asks the device for a plain symbol instead of an emoji.
function updateHearts() {
  const favourites = getFavourites();

  Array.from(grid.children).forEach(function (card) {
    const isFavourite = favourites.includes(card.dataset.template);
    const heart = card.querySelector(".heart-button");
    heart.textContent = (isFavourite ? "♥" : "♡") + "\uFE0E";
    heart.setAttribute("aria-pressed", String(isFavourite));
  });
}

function changeFavourite(template) {
  if (!toggleFavourite(template.id)) {
    showToast("Could not save your favourite. Please try again.", "error");
    return;
  }
  updateHearts();
  updateGallery();

  // In the Favourites filter the card has just disappeared, so offer Undo and
  // move focus to something that is still there
  if (getCard(template).hidden) {
    filterBox.querySelector(".chip-selected").focus();
    showToast(template.name + " removed from favourites", "success", "Undo", function () {
      changeFavourite(template);
    });
  }
}

/* 5. SELECTED TEMPLATE ------------------------------------------------------ */

// Marks the saved template with a badge and border, and names it above the cards
function showSelectedTemplate() {
  const data = getData();
  const selected = getTemplate(data.template);
  if (!selected) return; // the template files did not load

  const variant = getVariant(selected, data.variant);
  document.getElementById("current-template").textContent = selected.name + " (" + variant.name + ")";
  showVariant(selected, variant.id); // the card shows the saved colours

  Array.from(grid.children).forEach(function (card) {
    const isSelected = card.dataset.template === selected.id;
    card.classList.toggle("template-card-selected", isSelected);
    card.querySelector(".template-badge").hidden = !isSelected;

    const name = getTemplate(card.dataset.template).name;
    card.querySelector(".template-open").setAttribute(
      "aria-label",
      name + (isSelected ? ", selected. Open preview" : ". Open preview")
    );
  });
}

// Saves the choice, tells the user what happened and offers Undo.
// saveTemplateChoice() does not touch the user's details.
function selectTemplate(template, variantId) {
  const before = getData();

  if (!saveTemplateChoice(template.id, variantId)) {
    showToast("Could not save your choice. Please try again.", "error");
    return;
  }

  showSelectedTemplate();
  const variantName = getVariant(template, variantId).name;
  showToast(template.name + " (" + variantName + ") selected", "success", "Undo", function () {
    if (saveTemplateChoice(before.template, before.variant)) {
      showSelectedTemplate();
      showToast("Template changed back", "success");
    } else {
      showToast("Could not change it back. Please try again.", "error");
    }
  });
}

/* 6. PREVIEW DIALOG ---------------------------------------------------------- */

// Draws the large preview and sets the text of the main button
function drawDialog() {
  drawTemplate(openTemplate, document.getElementById("dialog-page"));

  const data = getData();
  const selected = getTemplate(data.template);
  const isSameTemplate = selected.id === openTemplate.id;
  const isSameVariant = isSameTemplate
    && getVariant(selected, data.variant).id === getVariant(openTemplate, shownVariants[openTemplate.id]).id;

  useButton.disabled = isSameVariant;
  if (isSameVariant) {
    useButton.textContent = "Already selected";
  } else {
    useButton.textContent = isSameTemplate ? "Use these colours" : "Use this template";
  }
}

function openPreview(template) {
  openTemplate = template;

  document.getElementById("dialog-title").textContent = template.name;
  document.getElementById("dialog-category").textContent = template.category;
  document.getElementById("dialog-text").textContent = template.description;
  dialogStage.setAttribute(
    "aria-label",
    template.name + " template with " + (myDataToggle.checked ? "your details" : "sample details")
  );

  const swatches = createVariantSwatches(template, shownVariants[template.id], function (variantId) {
    showVariant(template, variantId); // the card behind changes too
    drawDialog();
  });
  document.getElementById("dialog-variants").replaceChildren(swatches);

  drawDialog();
  dialog.showModal(); // also makes Esc close it, and returns focus afterwards
  dialogStage.scrollTop = 0;
}

document.getElementById("dialog-close").addEventListener("click", function () {
  dialog.close();
});

useButton.addEventListener("click", function () {
  dialog.close(); // first, because an open dialog would cover the toast
  selectTemplate(openTemplate, getVariant(openTemplate, shownVariants[openTemplate.id]).id);
});

/* 7. SURPRISE ME ------------------------------------------------------------- */

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// Opens a random template in random colours. It is not saved until the user
// agrees with "Use this template", so a surprise is never a problem.
document.getElementById("surprise-button").addEventListener("click", function () {
  // Leave out the saved template and the last one shown, so it is always new
  const current = getTemplate(getData().template);
  const choices = getTemplates().filter(function (template) {
    return template !== current && template !== openTemplate;
  });
  if (choices.length === 0) return; // the template files did not load

  const template = pickRandom(choices);
  showVariant(template, pickRandom(template.variants).id);
  openPreview(template);
});

/* 8. START UP ---------------------------------------------------------------- */

createFilters();

// Runs now and whenever the grid changes size, for example on a rotated phone
new ResizeObserver(updateThumbScale).observe(grid);

// "pageshow" runs after the template files have loaded. It also runs when the
// user returns with the browser's Back button, perhaps with new details.
window.addEventListener("pageshow", function () {
  if (grid.children.length === 0) {
    getTemplates().forEach(function (template) {
      grid.appendChild(createTemplateCard(template));
    });
  }
  updateMyDataToggle();
  drawAllCards();
  updateHearts();
  updateGallery();
  updateThumbScale();
  showSelectedTemplate();
});
