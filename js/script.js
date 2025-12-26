const menu = document.querySelectorAll(".navbar-menu");
const openMenuBtn = document.querySelectorAll(".menu-toggle");
const closeMenuBtn = document.querySelectorAll(".close-menu");
openMenuBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    menu.forEach((nav) => {
        nav.classList.add("active");
        document.body.style.overflow = "hidden";
    });
  });
});
closeMenuBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    menu.forEach((nav) => {
        nav.classList.remove("active");
        document.body.style.overflow = "auto";
    });
  });
});