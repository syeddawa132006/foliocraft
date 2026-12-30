/* ==========================================================================
   variant-swatches.js - the round colour buttons for a template's variants.
   Used by the gallery (templates.js) and the Customize panel (builder.js).
   Uses createElement() from preview.js and getVariant() from
   template-registry.js.
   ========================================================================== */

// Creates one button for each variant, followed by the name of the chosen one.
//   chosenId - the id of the variant to mark
//   onChoose - a function to run with the variant's id when one is clicked
function createVariantSwatches(template, chosenId, onChoose) {
  const box = createElement("div", "swatches");
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", template.name + " colours");

  template.variants.forEach(function (variant) {
    const button = createElement("button", "swatch");
    button.type = "button";
    button.dataset.variant = variant.id;
    button.title = variant.name;
    button.setAttribute("aria-label", variant.name);

    // Two colours, half and half
    const [first, second] = variant.swatch;
    button.style.background = `linear-gradient(135deg, ${first} 50%, ${second} 50%)`;

    button.addEventListener("click", function () {
      markChosenSwatch(box, template, variant.id);
      onChoose(variant.id);
    });
    box.appendChild(button);
  });

  box.appendChild(createElement("span", "swatch-name"));
  markChosenSwatch(box, template, chosenId);
  return box;
}

// Marks the chosen button and writes its name, so it does not rely on colour
function markChosenSwatch(box, template, chosenId) {
  const chosen = getVariant(template, chosenId);

  box.querySelectorAll(".swatch").forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.variant === chosen.id));
  });
  box.querySelector(".swatch-name").textContent = chosen.name;
}
