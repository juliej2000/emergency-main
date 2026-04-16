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
    window.location.href = "sikrezoner.html";
  });
}

/*beskytte sig*/

const js2tooltips = document.querySelectorAll(".js2-box");

js2tooltips.forEach((tooltip) => {
  const popup = tooltip.querySelector(".js2text");

  tooltip.addEventListener("mouseenter", () => {
    popup.classList.add("show");
  });

  tooltip.addEventListener("mouseleave", () => {
    popup.classList.remove("show");
  });
});

const beskyttesigBox = document.querySelector(".js2-box");
if (beskyttesigBox) {
  beskyttesigBox.style.cursor = "pointer";
  beskyttesigBox.addEventListener("click", () => {
    window.location.href = "register.html";
  });
}

/*alien*/

const js3tooltips = document.querySelectorAll(".js3-box");

js3tooltips.forEach((tooltip) => {
  const popup = tooltip.querySelector(".js3text");

  tooltip.addEventListener("mouseenter", () => {
    popup.classList.add("show");
  });

  tooltip.addEventListener("mouseleave", () => {
    popup.classList.remove("show");
  });
});

const alienBox = document.querySelector(".js3-box");
if (beskyttesigBox) {
  alienBox.style.cursor = "pointer";
  alienBox.addEventListener("click", () => {
    window.location.href = "instruction.html";
  });
}

/* register forms */

const form = document.getElementById("registerform");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent page reload to keep output visible

    document.getElementById("output-by").textContent = form.by.value || "";
    document.getElementById("output-name").textContent = form.name.value || "";
    document.getElementById("output-phone").textContent =
      form.phone.value || "";
    document.getElementById("output-date").textContent = form.date.value || "";
    document.getElementById("output-comment").textContent =
      form.comment.value || "";
    document.getElementById("output-help").textContent = form.help.value || "";

    const ressources = Array.from(
      form.querySelectorAll('input[name="ressources"]:checked'),
    )
      .map((input) => input.value)
      .join(", ");
    document.getElementById("output-ressources").textContent = ressources || "";

    form.reset();
  });
}

needhelp;
