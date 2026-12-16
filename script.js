const burgerButton = document.querySelector(".burger-button");
const dropDownMenu = document.querySelector(".dropdown-menu");

burgerButton.addEventListener("click", () => {
  burgerButton.classList.toggle("open");
  dropDownMenu.classList.toggle("open");
});
