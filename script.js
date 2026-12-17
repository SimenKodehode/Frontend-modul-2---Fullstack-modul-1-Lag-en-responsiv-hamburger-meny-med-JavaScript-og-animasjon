const burgerButton = document.querySelector(".burger-button");
const dropDownMenu = document.querySelector(".dropdown-menu");

burgerButton.addEventListener("click", () => {
  const isOpen = burgerButton.classList.toggle("open");
  dropDownMenu.classList.toggle("open");
  burgerButton.setAttribute("aria-expanded", isOpen);
  burgerButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && burgerButton.classList.contains("open")) {
    burgerButton.click();
  }
});
