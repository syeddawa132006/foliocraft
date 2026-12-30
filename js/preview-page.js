/* ==========================================================================
   preview-page.js - the full-size portfolio on preview.html and its downloads.
   Uses store.js, ui.js, portfolio-css.js, preview.js and template-registry.js.
   ========================================================================== */

const portfolioArea = document.getElementById("portfolio-area");
const pageTitle = document.title;

/* ---------- Showing the portfolio ---------- */

// Shows the portfolio, or a friendly message if nothing has been typed yet
function showPage() {
  const hasData = hasFormData();

  document.getElementById("preview-bar").hidden = !hasData;
  document.getElementById("empty-state").hidden = hasData;
  portfolioArea.hidden = !hasData;

  if (hasData) {
    const data = getData();
    renderPreview(data, portfolioArea);

    // Placeholders help while editing, but do not belong in the finished page
    portfolioArea.querySelectorAll(".placeholder").forEach(function (element) {
      element.remove();
    });

    // Without a name the initials circle would be empty
    const initials = portfolioArea.querySelector(".pf-initials");
    if (initials && data.personal.name === "") initials.remove();
  }
}

// "pageshow" also runs when the user returns with the browser's Back button
window.addEventListener("pageshow", showPage);

/* ---------- Download PDF ---------- */

function getPortfolioTitle() {
  const name = getData().personal.name;
  return name ? name + " - Portfolio" : "My portfolio";
}

// The print window can save as PDF. The print rules in style.css hide the
// navbar and the top bar.
document.getElementById("download-pdf").addEventListener("click", function () {
  window.print();
});

// Browsers suggest the page title as the PDF's file name, so change it
// while printing and put it back afterwards
window.addEventListener("beforeprint", function () {
  if (hasFormData()) document.title = getPortfolioTitle();
});

window.addEventListener("afterprint", function () {
  document.title = pageTitle;
});

/* ---------- Download HTML ---------- */

// Reads the theme colours the portfolio is using now and writes them as CSS,
// so the colour values are not repeated here.
function getThemeCss() {
  const names = ["--primary", "--text", "--text-muted", "--accent", "--bg", "--surface", "--border"];
  const styles = getComputedStyle(portfolioArea.querySelector(".portfolio"));

  const lines = names.map(function (name) {
    return "  " + name + ": " + styles.getPropertyValue(name).trim() + ";";
  });
  return ":root {\n" + lines.join("\n") + "\n}\n";
}

// Makes text safe to place in HTML, for example "<" becomes "&lt;"
function escapeHtml(text) {
  const box = document.createElement("div");
  box.textContent = text;
  return box.innerHTML;
}

// Builds the complete HTML file as text. "await" waits for the template's styles.
async function buildHtmlFile() {
  const template = getTemplate(getData().template);
  const templateCss = await getTemplateCss(template.id);

  // Some templates use an extra font, for example Royal
  const fontLink = template.fontUrl
    ? `\n<link rel="stylesheet" href="${escapeHtml(template.fontUrl)}">`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(getPortfolioTitle())}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;display=swap">${fontLink}
<style>
${getThemeCss()}${PORTFOLIO_CSS}${DOWNLOAD_CSS}${templateCss}</style>
</head>
<body>
${portfolioArea.innerHTML}
</body>
</html>
`;
}

// "Sara Ahmed" becomes "sara-ahmed-portfolio.html"
function getFileName() {
  const name = getData().personal.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-") // anything that is not a letter or number
    .replace(/^-|-$/g, "");      // no dash at the start or end
  return (name || "my") + "-portfolio.html";
}

document.getElementById("download-html").addEventListener("click", async function () {
  // A Blob is a file in memory. A temporary link lets the user download it.
  const file = new Blob([await buildHtmlFile()], { type: "text/html" });
  const address = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = address;
  link.download = getFileName();
  document.body.appendChild(link);
  link.click();
  link.remove();

  // Free the memory a little later, when the download has started
  setTimeout(function () {
    URL.revokeObjectURL(address);
  }, 1000);

  showToast("Downloading " + getFileName(), "success");
});
