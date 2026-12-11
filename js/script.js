const menuToggle = document.querySelector("#menuToggle");
const sidebar = document.querySelector("#sidebar");
const currentPage = document.querySelector("#currentPage");
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

menuToggle.addEventListener("click", () => {
  const isOpen = sidebar.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((button) => {
      button.classList.remove("is-active");
      button.removeAttribute("aria-current");
    });
    item.classList.add("is-active");
    item.setAttribute("aria-current", "page");
    currentPage.textContent = item.dataset.label;
    if (item.dataset.label !== "Inicio") {
      showToast(`Seleccionaste: ${item.dataset.label}`);
    }
    sidebar.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#exploreButton").addEventListener("click", (event) => {
  event.preventDefault();
  showToast("Colección Casa seleccionada");
});
