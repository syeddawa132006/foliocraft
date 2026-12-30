/* ==========================================================================
   templates.js - choosing a template on templates.html.
   Uses getData(), updateSection() and hasFormData() from store.js, and
   showToast() from ui.js.
   ========================================================================== */

const cards = document.querySelectorAll(".template-card");
const dialog = document.getElementById("change-dialog");

// The card waiting for the user's answer in the dialog
let pendingCard = null;

// Marks the saved template's card. CSS uses aria-pressed to draw the accent
// border and check icon, and screen readers use it to say "pressed".
function showSelectedCard() {
  const savedTemplate = getData().template;

  cards.forEach(function (card) {
    const isSelected = card.dataset.template === savedTemplate;
    card.setAttribute("aria-pressed", String(isSelected));
  });
}

// Saves the card's template, tells the user what happened and offers Undo
function selectTemplate(card) {
  const name = card.querySelector(".template-name").textContent;
  const oldTemplate = getData().template;

  if (updateSection("template", card.dataset.template)) {
    showSelectedCard();
    showToast(name + " template selected", "success", "Undo", function () {
      updateSection("template", oldTemplate);
      showSelectedCard();
      showToast("Template changed back", "success");
    });
  } else {
    showToast("Could not save your choice. Please try again.", "error");
  }
}

// A click, or Enter/Space on the keyboard (a <button> treats them the same)
cards.forEach(function (card) {
  card.addEventListener("click", function () {
    // Already selected: nothing to change
    if (card.dataset.template === getData().template) return;

    if (hasFormData()) {
      pendingCard = card;
      dialog.showModal(); // ask first
    } else {
      selectTemplate(card); // nothing typed yet, so no need to ask
    }
  });
});

document.getElementById("dialog-cancel").addEventListener("click", function () {
  dialog.close();
});

document.getElementById("dialog-change").addEventListener("click", function () {
  dialog.close();
  selectTemplate(pendingCard);
});

// Show the saved choice when the page opens. "pageshow" also runs when the user
// returns with the browser's Back button.
window.addEventListener("pageshow", showSelectedCard);
