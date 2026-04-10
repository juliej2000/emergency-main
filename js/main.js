const tooltips = document.querySelectorAll(".js-tooltip");

tooltips.forEach((tooltip) => {
  const popup = tooltip.querySelector(".tooltiptext");

  tooltip.addEventListener("mouseenter", () => {
    popup.classList.add("show");
  });

  tooltip.addEventListener("mouseleave", () => {
    popup.classList.remove("show");
  });
});

const sikrezonerBox = document.querySelector(".js-tooltip");
if (sikrezonerBox) {
  sikrezonerBox.style.cursor = "pointer";
  sikrezonerBox.addEventListener("click", () => {
    window.location.href = "instruction.html";
  });
}
