/* ==========================================================================
   builder.js - the 5-step form on builder.html.
   Uses store.js (load and save), validation.js (checks), preview.js (live
   preview), template-registry.js and variant-swatches.js (template and
   colours), strength.js (% complete) and ui.js (toasts).
   1. Saving   2. Text fields   3. Skills   4. Projects and education
   5. Moving between steps      6. Live preview and strength
   7. Undo     8. Start over    9. Keyboard shortcuts   10. Start up
   ========================================================================== */

const TOTAL_STEPS = 5;
const STEP_KEY = "foliocraft-step";
const SUGGESTED_SKILLS = ["HTML", "CSS", "JavaScript", "Java", "Python", "Figma", "SQL", "Communication"];

const builderForm = document.getElementById("builder-form");
const backButton = document.getElementById("back-button");
const nextButton = document.getElementById("next-button");
const skillInput = document.getElementById("skill-input");

let currentStep = 1;  // the step on screen
let furthestStep = 1; // the furthest step reached so far
let skills = [];      // the chosen skills

/* 1. SAVING ---------------------------------------------------------------- */

// Saves one section, tells the user whether it worked and redraws the preview.
// Every change to a field goes through here, so the preview is always live.
//   field - the text field being typed in, if any (used to group Undo states)
function save(sectionName, value, field) {
  const before = getData();
  const isSaved = updateSection(sectionName, value);

  showSaveStatus(isSaved);

  const step = document.querySelector('[data-section="' + sectionName + '"]').dataset.step;
  recordChange(before, Number(step), field);

  updatePreview();
}

let saveStatusTimer = null;

// Shows "Saved ✓" for 2 seconds. The fade itself is a CSS transition.
// A failed save stays on screen, because the user needs to know about it.
function showSaveStatus(isSaved) {
  const status = document.getElementById("save-status");
  clearTimeout(saveStatusTimer);
  status.textContent = isSaved ? "Saved ✓" : "Not saved";
  status.classList.add("save-status-visible");

  if (isSaved) {
    saveStatusTimer = setTimeout(function () {
      status.classList.remove("save-status-visible");
    }, 2000);
  } else {
    showToast("Could not save your changes. Your browser storage may be full or turned off.", "error");
  }
}

/* 2. TEXT FIELDS ----------------------------------------------------------- */

// Reads all fields inside a box into an object, such as { name: "Sara", ... }
function readFields(box) {
  const values = {};
  box.querySelectorAll("[data-key]").forEach(function (input) {
    values[input.dataset.key] = input.value.trim();
  });
  return values;
}

// The opposite: puts saved values into the fields inside a box
function fillFields(box, values) {
  box.querySelectorAll("[data-key]").forEach(function (input) {
    input.value = values[input.dataset.key] || "";
  });
}

// Reads a whole section from the page and saves it
function saveSection(sectionName, field) {
  const step = document.querySelector('[data-section="' + sectionName + '"]');

  if (sectionName === "projects" || sectionName === "education") {
    const entries = Array.from(step.querySelectorAll(".entry")).map(readFields);

    // Leave out entries where nothing has been typed
    const filledEntries = entries.filter(function (entry) {
      return Object.values(entry).some(function (text) {
        return text !== "";
      });
    });
    save(sectionName, filledEntries, field);
  } else {
    save(sectionName, readFields(step), field);
  }
}

// Save on every change. The skill box has no data-key: it saves when added.
builderForm.addEventListener("input", function (event) {
  if (event.target.dataset.key) {
    saveSection(event.target.closest(".step").dataset.section, event.target);
  }
});

/* 3. SKILLS ---------------------------------------------------------------- */

// Creates the suggestion chips once. Clicking a chip turns the skill on or off.
function createSuggestions() {
  SUGGESTED_SKILLS.forEach(function (skill) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = skill;
    chip.addEventListener("click", function () {
      if (skills.includes(skill)) {
        removeSkill(skill);
      } else {
        skills.push(skill);
        skillsChanged();
      }
    });
    document.getElementById("suggestions").appendChild(chip);
  });
}

function removeSkill(skill) {
  skills = skills.filter(function (item) {
    return item !== skill;
  });
  skillsChanged();
}

// Saves the skills and updates both chip lists
function skillsChanged() {
  save("skills", skills);
  showSkills();
}

function showSkills() {
  // Suggestions: mark the chosen ones
  document.querySelectorAll("#suggestions .chip").forEach(function (chip) {
    const isChosen = skills.includes(chip.textContent);
    chip.classList.toggle("chip-selected", isChosen);
    chip.setAttribute("aria-pressed", String(isChosen));
  });

  // "Your skills": empty the list and build it again
  const list = document.getElementById("chosen-skills");
  list.textContent = "";

  if (skills.length === 0) {
    const emptyText = document.createElement("p");
    emptyText.className = "empty-text";
    emptyText.textContent = "No skills yet. Type one above or click a suggestion.";
    list.appendChild(emptyText);
  }

  skills.forEach(function (skill) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = skill + " ✕";
    chip.setAttribute("aria-label", "Remove " + skill);
    chip.addEventListener("click", function () {
      removeSkill(skill);
      skillInput.focus(); // the clicked chip is gone, so move focus somewhere useful
    });
    list.appendChild(chip);
  });
}

// Adds whatever is in the text box. Commas separate skills: "Excel, Canva".
function addTypedSkills() {
  const typedSkills = skillInput.value.split(",");
  skillInput.value = "";

  typedSkills.forEach(function (typed) {
    typed = typed.trim();
    if (typed === "") return;

    // Finds the same word in a list, ignoring capital letters
    function findIn(list) {
      return list.find(function (item) {
        return item.toLowerCase() === typed.toLowerCase();
      });
    }

    if (findIn(skills)) {
      showToast(typed + " is already in your skills", "info");
    } else {
      // "html" becomes "HTML", so the matching suggestion is also marked
      skills.push(findIn(SUGGESTED_SKILLS) || typed);
      skillsChanged();
    }
  });
}

document.getElementById("add-skill").addEventListener("click", function () {
  addTypedSkills();
  skillInput.focus(); // ready for the next skill
});

skillInput.addEventListener("keydown", function (event) {
  // Enter adds the typed skill. If the box is empty, or with Ctrl, the general
  // shortcuts in part 9 are used instead.
  if (event.key === "Enter" && !event.ctrlKey && !event.metaKey && skillInput.value.trim() !== "") {
    event.preventDefault();
    addTypedSkills();
  }
});

/* 4. PROJECTS AND EDUCATION -------------------------------------------------
   Both work the same way. sectionName is "projects" or "education". */

let entryCounter = 0; // gives every entry its own ids

// Copies the HTML <template>, fills it in and adds it to the list
function addEntry(sectionName, values) {
  const template = document.getElementById(sectionName + "-template");
  const entry = template.content.firstElementChild.cloneNode(true);
  entryCounter++;

  // Connect each label, tooltip and error message to its field using ids
  entry.querySelectorAll(".field").forEach(function (field) {
    const input = field.querySelector("[data-key]");
    const id = "entry-" + entryCounter + "-" + input.dataset.key;
    input.id = id;
    field.querySelector("label").htmlFor = id;
    field.querySelector(".tooltip-text").id = id + "-tip";
    field.querySelector(".help-button").setAttribute("aria-describedby", id + "-tip");

    const errorBox = field.querySelector(".error-text");
    if (errorBox) {
      errorBox.id = id + "-error";
      errorBox.setAttribute("aria-live", "polite");
      input.setAttribute("aria-describedby", id + "-error");
    }
  });

  entry.querySelector(".delete-entry").addEventListener("click", function () {
    deleteEntry(sectionName, entry);
  });

  fillFields(entry, values);
  document.getElementById(sectionName + "-list").appendChild(entry);
  numberEntries(sectionName);
  return entry;
}

// Writes "Project 1", "Project 2"... again after adding or deleting
function numberEntries(sectionName) {
  const word = sectionName === "projects" ? "Project" : "Education";
  const entries = document.getElementById(sectionName + "-list").children;

  Array.from(entries).forEach(function (entry, index) {
    const title = word + " " + (index + 1);
    entry.querySelector(".entry-title").textContent = title;
    entry.querySelector(".delete-entry").setAttribute("aria-label", "Delete " + title);
    entry.setAttribute("aria-label", title);
  });
}

// Deletes at once but offers Undo, which is quicker than asking every time
function deleteEntry(sectionName, entry) {
  const list = document.getElementById(sectionName + "-list");
  const position = Array.from(list.children).indexOf(entry);

  // Move focus first, because the Delete button is about to disappear
  list.parentElement.querySelector(".add-entry").focus();
  entry.remove();
  numberEntries(sectionName);
  saveSection(sectionName);

  // This Undo brings back exactly this entry, even if the user has changed
  // something else since. The Undo button (part 7) restores the last change.
  showToast("Entry deleted", "success", "Undo", function () {
    // Put it back in its old place, or at the end if that place is gone
    list.insertBefore(entry, list.children[position] || null);
    numberEntries(sectionName);
    saveSection(sectionName);
  });
}

document.querySelectorAll(".add-entry").forEach(function (button) {
  button.addEventListener("click", function () {
    const entry = addEntry(button.closest(".step").dataset.section, {});
    entry.querySelector(".input").focus();
  });
});

/* 5. MOVING BETWEEN STEPS -------------------------------------------------- */

function getStep(number) {
  return document.querySelector('.step[data-step="' + number + '"]');
}

// Shows one step and updates the progress bar, step buttons, Back and Next
function showStep(number) {
  currentStep = number;
  furthestStep = Math.max(furthestStep, number);

  document.querySelectorAll(".step").forEach(function (step) {
    step.hidden = Number(step.dataset.step) !== currentStep;
  });

  document.getElementById("step-count").textContent = "Step " + currentStep + " of " + TOTAL_STEPS;
  document.getElementById("progress").setAttribute("aria-valuenow", currentStep);
  document.getElementById("progress-fill").style.width = (currentStep / TOTAL_STEPS) * 100 + "%";

  document.querySelectorAll(".step-button").forEach(function (button) {
    const buttonStep = Number(button.dataset.go);
    const isDone = buttonStep < furthestStep;

    button.disabled = buttonStep > furthestStep; // cannot skip ahead
    button.classList.toggle("step-done", isDone);
    button.querySelector(".step-dot").textContent = isDone ? "✓" : buttonStep;

    if (buttonStep === currentStep) {
      button.setAttribute("aria-current", "step");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  backButton.disabled = currentStep === 1;
  nextButton.textContent = currentStep === TOTAL_STEPS ? "Preview" : "Next";

  rememberStep();
}

// Checks some steps in order. If one has a mistake, opens it, focuses the
// first wrong field and returns false. Returns true if all are fine.
function checkSteps(from, to) {
  for (let number = from; number <= to; number++) {
    const wrongField = findFirstError(getStep(number));

    if (wrongField) {
      if (number !== currentStep) showStep(number);

      // The field may be inside a closed "More options"
      const moreOptions = wrongField.closest("details");
      if (moreOptions) moreOptions.open = true;

      wrongField.focus();
      return false;
    }
  }
  return true;
}

// Going back is always allowed. Going forward needs the steps between to be valid.
function goToStep(number) {
  addTypedSkills(); // do not lose a skill that was typed but not added

  if (number > currentStep && !checkSteps(currentStep, number - 1)) return;

  showStep(number);

  focusStepHeading();
}

// Starts at the top of the step; screen readers read its heading
function focusStepHeading() {
  window.scrollTo(0, 0);
  getStep(currentStep).querySelector("h2").focus({ preventScroll: true });
}

// Goes to the next step, or to the preview page after the last one
function goNext() {
  if (currentStep < TOTAL_STEPS) {
    goToStep(currentStep + 1);
  } else if (checkSteps(1, TOTAL_STEPS)) {
    window.location.href = "preview.html";
  }
}

backButton.addEventListener("click", function () {
  goToStep(currentStep - 1);
});

// "submit" runs when the Next button is used
builderForm.addEventListener("submit", function (event) {
  event.preventDefault(); // do not reload the page
  goNext();
});

document.querySelectorAll(".step-button").forEach(function (button) {
  button.addEventListener("click", function () {
    goToStep(Number(button.dataset.go));
  });
});

// Remembers the step until the tab is closed, so a refresh or coming back from
// Preview does not send the user to step 1 again.
function rememberStep() {
  try {
    sessionStorage.setItem(STEP_KEY, JSON.stringify({ current: currentStep, furthest: furthestStep }));
  } catch (error) {
    console.error("Could not remember the step:", error);
  }
}

function getRememberedStep() {
  try {
    return JSON.parse(sessionStorage.getItem(STEP_KEY)) || { current: 1, furthest: 1 };
  } catch (error) {
    return { current: 1, furthest: 1 };
  }
}

/* 6. LIVE PREVIEW AND STRENGTH ---------------------------------------------- */

const previewPanel = document.getElementById("preview-panel");
const sizeButtons = document.querySelectorAll(".preview-sizes .chip");

let shownPhotoUrl = getData().personal.photoUrl;
let photoTimer = null;

// Redraws everything that depends on the saved data
function updatePreview() {
  const data = getData();

  // A half-typed photo link would try to load after every letter and fill the
  // console with errors. So keep the old photo until typing stops for a moment.
  clearTimeout(photoTimer);
  if (data.personal.photoUrl !== shownPhotoUrl) {
    data.personal.photoUrl = shownPhotoUrl; // only for this drawing, not saved
    photoTimer = setTimeout(function () {
      shownPhotoUrl = getData().personal.photoUrl;
      updatePreview();
    }, 600);
  }

  renderPreview(data, previewPanel);
  showTemplateChoice(data);

  const strength = getStrength(data);
  document.getElementById("strength-text").textContent = strength.percent + "% complete: " + strength.hint;
  document.getElementById("strength").setAttribute("aria-valuenow", strength.percent);
  document.getElementById("strength-fill").style.width = strength.percent + "%";
}

// Desktop / Mobile: only the panel's width changes. The portfolio's own CSS
// notices the new width and rearranges itself.
sizeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    previewPanel.classList.toggle("preview-mobile", button.dataset.size === "mobile");

    sizeButtons.forEach(function (other) {
      const isChosen = other === button;
      other.classList.toggle("chip-selected", isChosen);
      other.setAttribute("aria-pressed", String(isChosen));
    });
  });
});

// "pageshow" runs when the page opens, and also when the user returns with the
// browser's Back button, for example after choosing another template.
window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    // Back button: old states may hold the old template, so forget them
    undoStates = [];
    updateUndoButton();
  }
  updatePreview();
});

/* TEMPLATE SWITCHER AND CUSTOMIZE PANEL ---------------------------------------
   Part of the live preview: both sit above it and only change how it looks. */

const templateSelect = document.getElementById("template-select");
const variantBox = document.getElementById("customize-variants");

let swatchesTemplate = null; // the template whose colour buttons are shown

// Makes the dropdown and colour buttons match the saved choice. It runs with
// every preview update, so it is also right after Undo and Start over.
function showTemplateChoice(data) {
  const template = getTemplate(data.template);
  if (!template) return; // files still loading: "pageshow" will do it soon

  if (templateSelect.options.length === 0) {
    getTemplates().forEach(function (item) {
      templateSelect.add(new Option(item.name, item.id));
    });
  }
  templateSelect.value = template.id;

  // Build new buttons only for another template. Otherwise the button that was
  // just clicked would be replaced and lose keyboard focus.
  if (swatchesTemplate !== template) {
    swatchesTemplate = template;
    variantBox.replaceChildren(createVariantSwatches(template, data.variant, function (variantId) {
      changeTemplate(template.id, variantId);
    }));
  } else {
    markChosenSwatch(variantBox, template, data.variant);
  }
}

// Saves another template or variant, and records it for the Undo button.
// Returns true if it was saved.
function saveTemplateChange(templateId, variantId) {
  const before = getData();
  const isSaved = saveTemplateChoice(templateId, variantId);

  showSaveStatus(isSaved); // also shows an error toast if it failed
  recordChange(before, currentStep);
  updatePreview();
  return isSaved;
}

// The same, but also offers Undo in a toast. That Undo brings back only the
// template and colours, even if the user has typed something since.
function changeTemplate(templateId, variantId) {
  const before = getData();
  const template = getTemplate(templateId);

  // Already chosen: nothing to change
  const isSameVariant = getVariant(template, before.variant) === getVariant(template, variantId);
  if (getTemplate(before.template) === template && isSameVariant) return;

  if (!saveTemplateChange(templateId, variantId)) return;

  const name = template.name + " (" + getVariant(template, variantId).name + ")";
  showToast("Changed to " + name, "success", "Undo", function () {
    if (saveTemplateChange(before.template, before.variant)) {
      showToast("Template changed back", "success");
    }
  });
}

templateSelect.addEventListener("change", function () {
  changeTemplate(templateSelect.value, ""); // "" = the template's first colours
});

/* 7. UNDO -------------------------------------------------------------------
   Before each change we keep a copy of the whole portfolio in a list (a stack).
   Undo takes the newest copy off the list and puts it back. */

const MAX_UNDO_STATES = 20;
const TYPING_PAUSE = 1000; // milliseconds

const undoButton = document.getElementById("undo-button");
let undoStates = [];       // each item is { data, step }, newest last
let lastTypedField = null; // together these two group typing into one state
let lastTypedTime = 0;

// Compares two portfolios by turning both into text
function isSameData(first, second) {
  return JSON.stringify(first) === JSON.stringify(second);
}

// Remembers how things were before a change.
//   before - the portfolio before the change
//   step   - the step where it happened, so Undo can show it
//   field  - the text field being typed in, or nothing for other changes
function recordChange(before, step, field) {
  // Letters typed in one field without a pause count as one change.
  // Otherwise 20 states would only be 20 letters.
  const isSameTyping = Boolean(field) && field === lastTypedField && Date.now() - lastTypedTime < TYPING_PAUSE;
  lastTypedField = field || null;
  lastTypedTime = Date.now();

  const after = getData();
  if (isSameData(before, after)) return; // nothing really changed

  const newest = undoStates[undoStates.length - 1];
  if (newest && isSameData(newest.data, after)) {
    // The user reversed the change by hand, so that state is not needed
    undoStates.pop();
    lastTypedField = null;
  } else if (!isSameTyping) {
    undoStates.push({ data: before, step: step });
    if (undoStates.length > MAX_UNDO_STATES) undoStates.shift(); // drop the oldest
  }

  updateUndoButton();
}

function updateUndoButton() {
  undoButton.disabled = undoStates.length === 0;
}

function undo() {
  if (undoStates.length === 0) {
    showToast("Nothing to undo", "info");
    return;
  }

  const focused = document.activeElement;
  const state = undoStates.pop();
  lastTypedField = null;

  const isSaved = saveData(state.data);
  fillForm(state.data);
  showStep(state.step); // show the user what changed
  updateUndoButton();
  updatePreview();

  // This also replaces an old "Entry deleted" toast, whose Undo no longer fits
  showToast("Last change undone", "success");
  showSaveStatus(isSaved);

  // Move focus only if the focused control has gone, is hidden or is disabled
  if (!focused.isConnected || focused.closest("[hidden]") || focused.disabled) {
    focusStepHeading();
  }
}

undoButton.addEventListener("click", undo);

/* 8. START OVER ------------------------------------------------------------ */

const startOverDialog = document.getElementById("start-over-dialog");

document.getElementById("start-over-button").addEventListener("click", function () {
  startOverDialog.showModal(); // ask first
});

document.getElementById("start-over-cancel").addEventListener("click", function () {
  startOverDialog.close();
});

document.getElementById("start-over-confirm").addEventListener("click", function () {
  startOverDialog.close();

  const before = getData();
  const emptyData = resetData();

  // Do not say "cleared" if the browser could not save the empty portfolio
  if (hasFormData()) {
    showToast("Could not clear your details. Please try again.", "error");
    return;
  }

  recordChange(before, currentStep); // so even this can be undone

  skillInput.value = "";
  fillForm(emptyData);
  furthestStep = 1;
  showStep(1);
  updatePreview();
  focusStepHeading();
  showToast("Everything is cleared. Use the Undo button to get it back.", "success");
});

/* 9. KEYBOARD SHORTCUTS ---------------------------------------------------- */

const shortcutsDialog = document.getElementById("shortcuts-dialog");

document.getElementById("shortcuts-button").addEventListener("click", function () {
  shortcutsDialog.showModal();
});

document.getElementById("shortcuts-close").addEventListener("click", function () {
  shortcutsDialog.close();
});

// Moves from one field to the next visible one, or to Next after the last
function focusNextField(field) {
  const fields = Array.from(getStep(currentStep).querySelectorAll(".input")).filter(function (input) {
    return !input.closest("details:not([open])"); // skip a closed "More options"
  });

  const nextField = fields[fields.indexOf(field) + 1];
  (nextField || nextButton).focus();
}

document.addEventListener("keydown", function (event) {
  // Stop if a dialog is open, if the skill box already used this key, or if
  // Enter is only confirming a word (isComposing, for example in Chinese)
  if (document.querySelector("dialog[open]") || event.defaultPrevented || event.isComposing) return;

  const isCtrl = event.ctrlKey || event.metaKey; // metaKey is Cmd on a Mac

  if (isCtrl && !event.shiftKey && event.key.toLowerCase() === "z") {
    // A skill that is typed but not added is not saved yet, so let the
    // browser's own undo handle that box
    if (event.target === skillInput && skillInput.value !== "") return;
    event.preventDefault();
    undo();
  } else if (isCtrl && event.key === "Enter") {
    event.preventDefault();
    goNext();
  } else if (event.key === "Enter" && event.target.matches(".step .input")) {
    // Shift + Enter in a large text box: let the browser add a new line
    if (event.shiftKey && event.target.matches("textarea")) return;
    event.preventDefault();
    focusNextField(event.target);
  }
});

/* 10. START UP ------------------------------------------------------------- */

// Shows a list of projects or education entries
function fillList(sectionName, entries) {
  const list = document.getElementById(sectionName + "-list");

  // With nothing saved, show one empty entry so the user can start typing
  if (entries.length === 0) entries = [{}];

  if (list.children.length === entries.length) {
    // Same number: only change the text, so the user's focus is not lost
    Array.from(list.children).forEach(function (entry, index) {
      fillFields(entry, entries[index]);
    });
  } else {
    list.textContent = "";
    entries.forEach(function (values) {
      addEntry(sectionName, values);
    });
  }
}

// Puts a whole portfolio into the form (page opening, Undo and Start over)
function fillForm(data) {
  fillFields(getStep(1), data.personal);
  fillFields(getStep(5), data.contact);
  fillList("projects", data.projects);
  fillList("education", data.education);

  skills = data.skills;
  showSkills();

  // Open "More options" if something is filled in there
  document.querySelectorAll(".more-options").forEach(function (box) {
    if (box.querySelector(".input").value !== "") box.open = true;
  });

  clearErrors(builderForm);
}

createSuggestions();
fillForm(getData());
initValidation(builderForm);

const remembered = getRememberedStep();
furthestStep = remembered.furthest;
showStep(remembered.current);
