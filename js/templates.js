/* ==========================================================================
   templates.js - the template gallery on templates.html.
   Uses getTemplates() and getTemplate() from template-registry.js,
   renderPreview() from preview.js, SAMPLE_DATA from sample-data.js, getData()
   and updateSection() from store.js, and showToast() from ui.js.

   1. Cards   2. Filter and search   3. Selected template   4. Preview dialog
   5. Start up
   ========================================================================== */

const CATEGORIES = ["All", "Professional", "Creative", "Colorful", "Developer", "Minimal"];

// Thumbnails are drawn at this width (like a small desktop page), then shrunk.
// Must match the width of .thumb-page in style.css.
const THUMB_PAGE_WIDTH = 800;

const grid = document.getElementById("template-grid");
const filterBox = document.getElementById("category-filters");
const searchInput = document.getElementById("template-search");
const emptyMessage = document.getElementById("gallery-empty");

const dialog = document.getElementById("template-dialog");
const dialogStage = document.getElementById("dialog-stage");
const useButton = document.getElementById("dialog-use");

let chosenCategory = "All";
let openTemplate = null; // the template shown in the dialog

/* 1. CARDS ------------------------------------------------------------------ */

// Draws a template with the sample data. Only the template id is different.
function renderSample(template, container) {
  renderPreview({ ...SAMPLE_DATA, template: template.id }, container);
}

// The coloured dots. They come from the template's own file.
function createSwatches(colors) {
  const box = createElement("span", "swatches");
  box.setAttribute("aria-hidden", "true"); // decoration, the thumbnail is hidden too
  colors.forEach(function (color) {
    const swatch = createElement("span", "swatch");
    swatch.style.backgroundColor = color;
    box.appendChild(swatch);
  });
  return box;
}

function createTemplateCard(template) {
  const card = createElement("li", "card template-card");
  card.dataset.template = template.id;

  // "inert" means the links inside the tiny page cannot be clicked or focused
  const thumb = createElement("div", "thumb");
  thumb.inert = true;
  thumb.setAttribute("aria-hidden", "true");
  const page = createElement("div", "thumb-page");
  renderSample(template, page);
  thumb.appendChild(page);

  // A real <button>, so Tab, Enter and Space work by themselves. CSS stretches
  // it over the whole card, so a click anywhere on the card opens the preview.
  const heading = createElement("h2", "template-name");
  const button = createElement("button", "template-open", template.name);
  button.type = "button";
  button.addEventListener("click", function () {
    openPreview(template);
  });
  heading.appendChild(button);

  const details = createElement("div", "template-details");
  details.append(
    createElement("span", "template-tag", template.category),
    createSwatches(template.colors)
  );

  const badge = createElement("span", "template-badge", "✓ Selected");
  badge.hidden = true;

  card.append(thumb, heading, createElement("p", "template-text", template.description), details, badge);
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

/* 2. FILTER AND SEARCH ------------------------------------------------------ */

function createFilters() {
  CATEGORIES.forEach(function (category) {
    const chip = createElement("button", "chip", category);
    chip.type = "button";
    chip.addEventListener("click", function () {
      chosenCategory = category;
      updateGallery();
    });
    filterBox.appendChild(chip);
  });
}

// Shows only the cards that match both the category and the search text
function updateGallery() {
  const searchText = searchInput.value.trim().toLowerCase();
  let shownCount = 0;

  Array.from(grid.children).forEach(function (card) {
    const template = getTemplate(card.dataset.template);
    const isInCategory = chosenCategory === "All" || template.category === chosenCategory;
    const isInSearch = template.name.toLowerCase().includes(searchText);

    card.hidden = !(isInCategory && isInSearch);
    if (!card.hidden) shownCount++;
  });

  Array.from(filterBox.children).forEach(function (chip) {
    const isChosen = chip.textContent === chosenCategory;
    chip.classList.toggle("chip-selected", isChosen);
    chip.setAttribute("aria-pressed", String(isChosen));
  });

  // Screen readers read this line aloud when it changes (role="status")
  document.getElementById("gallery-count").textContent =
    "Showing " + shownCount + " of " + grid.children.length + " templates";
  emptyMessage.hidden = shownCount > 0;
}

searchInput.addEventListener("input", updateGallery);

document.getElementById("clear-filters").addEventListener("click", function () {
  chosenCategory = "All";
  searchInput.value = "";
  updateGallery();
  searchInput.focus(); // this button is hidden now, so move focus somewhere useful
});

/* 3. SELECTED TEMPLATE ------------------------------------------------------ */

// Marks the saved template with a badge and border, and names it above the cards
function showSelectedTemplate() {
  const selected = getTemplate(getData().template);
  if (!selected) return; // the template files did not load

  document.getElementById("current-template").textContent = selected.name;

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
// updateSection() changes only "template", so the user's details stay the same.
function selectTemplate(template) {
  const oldId = getData().template;

  if (!updateSection("template", template.id)) {
    showToast("Could not save your choice. Please try again.", "error");
    return;
  }

  showSelectedTemplate();
  showToast(template.name + " template selected", "success", "Undo", function () {
    if (updateSection("template", oldId)) {
      showSelectedTemplate();
      showToast("Template changed back", "success");
    } else {
      showToast("Could not change it back. Please try again.", "error");
    }
  });
}

/* 4. PREVIEW DIALOG ---------------------------------------------------------- */

function openPreview(template) {
  openTemplate = template;
  const isSelected = getTemplate(getData().template).id === template.id;

  document.getElementById("dialog-title").textContent = template.name;
  document.getElementById("dialog-category").textContent = template.category;
  document.getElementById("dialog-text").textContent = template.description;
  dialogStage.setAttribute("aria-label", template.name + " template with sample details");
  useButton.textContent = isSelected ? "Already selected" : "Use this template";
  useButton.disabled = isSelected;

  renderSample(template, document.getElementById("dialog-page"));
  dialog.showModal(); // also makes Esc close it, and returns focus afterwards
  dialogStage.scrollTop = 0;
}

document.getElementById("dialog-close").addEventListener("click", function () {
  dialog.close();
});

useButton.addEventListener("click", function () {
  dialog.close(); // first, because an open dialog would cover the toast
  selectTemplate(openTemplate);
});

/* 5. START UP ---------------------------------------------------------------- */

createFilters();

// Runs now and whenever the grid changes size, for example on a rotated phone
new ResizeObserver(updateThumbScale).observe(grid);

// "pageshow" runs after the template files have loaded. It also runs when the
// user returns with the browser's Back button; the cards may exist already then.
window.addEventListener("pageshow", function () {
  if (grid.children.length === 0) {
    getTemplates().forEach(function (template) {
      grid.appendChild(createTemplateCard(template));
    });
  }
  updateGallery();
  updateThumbScale();
  showSelectedTemplate();
});
