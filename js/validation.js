/* ==========================================================================
   validation.js - the rules for form fields and how errors are shown.
   A field picks its rule in the HTML, for example data-check="email".
   ========================================================================== */

// Checks one value. Returns a plain message if it is wrong, or "" if it is fine.
// Only the name is required, so every other field may be empty.
function getErrorMessage(rule, value) {
  value = value.trim(); // ignore spaces at the start and end

  if (rule === "name") {
    return value === "" ? "Please enter your name" : "";
  }

  if (value === "") return "";

  if (rule === "email") {
    if (!value.includes("@")) return "Email is missing @";

    const parts = value.split("@");
    const beforeAt = parts[0];
    const afterAt = parts[1];
    if (parts.length > 2) return "Email can only have one @";
    if (beforeAt === "") return "Email is missing the part before @";
    if (!afterAt.includes(".")) return "Email is missing a dot after @, like gmail.com";
    if (afterAt.startsWith(".") || afterAt.endsWith(".")) return "Email is not complete";
  }

  if (rule === "link") {
    const lower = value.toLowerCase();
    if (!lower.startsWith("http://") && !lower.startsWith("https://")) {
      return "Link must start with http:// or https://";
    }
    if (lower === "http://" || lower === "https://") return "Link is not complete";
  }

  if (rule === "phone") {
    // ^ start, [0-9]+ one or more digits, $ end: so nothing but digits
    if (!/^[0-9]+$/.test(value)) return "Phone can only have numbers";
  }

  return "";
}

// Checks one field and shows or clears its message. Returns true if it is fine.
function validateField(input) {
  const message = getErrorMessage(input.dataset.check, input.value);
  const errorBox = input.closest(".field").querySelector(".error-text");

  errorBox.textContent = message;
  input.classList.toggle("input-error", message !== "");
  input.setAttribute("aria-invalid", String(message !== "")); // for screen readers

  return message === "";
}

// Checks every field in a step, so all mistakes show at once.
// Returns the first wrong field, or null if the step is fine.
function findFirstError(step) {
  let firstWrong = null;

  step.querySelectorAll("[data-check]").forEach(function (input) {
    const isValid = validateField(input);
    if (!isValid && firstWrong === null) firstWrong = input;
  });

  return firstWrong;
}

// Removes all error messages, for example after Undo or Start over
function clearErrors(form) {
  form.querySelectorAll(".input-error").forEach(function (input) {
    input.classList.remove("input-error");
    input.setAttribute("aria-invalid", "false");
    input.closest(".field").querySelector(".error-text").textContent = "";
  });
}

// Connects the checks to a form. One listener on the form covers all fields,
// including projects that are added later.
function initValidation(form) {
  // Screen readers read a message aloud when it appears
  form.querySelectorAll(".error-text").forEach(function (errorBox) {
    errorBox.setAttribute("aria-live", "polite");
  });

  // "focusout" happens when the user leaves a field
  form.addEventListener("focusout", function (event) {
    if (event.target.dataset.check) validateField(event.target);
  });

  // While typing, only re-check a field that is already wrong. The message goes
  // as soon as it is fixed, and nobody is told off while still typing.
  form.addEventListener("input", function (event) {
    if (event.target.classList.contains("input-error")) validateField(event.target);
  });
}
