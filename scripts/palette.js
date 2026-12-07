const palette = document.querySelector(".palette");
const swatches = Array.from(palette.querySelectorAll("[data-palette]"));

function selectPalette(name) {
  document.documentElement.dataset.theme = name;
  for (const swatch of swatches) {
    swatch.setAttribute("aria-pressed", String(swatch.dataset.palette === name));
  }
}

for (const swatch of swatches) {
  swatch.addEventListener("click", () => selectPalette(swatch.dataset.palette));
}

palette.hidden = false;
