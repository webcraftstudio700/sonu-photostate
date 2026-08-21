// Close mobile menu after clicking a navigation link
const navLinks = document.querySelectorAll(".nav-link");
const navMenu = document.querySelector(".navbar-collapse");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navMenu.classList.contains("show")) {
            const menuButton = document.querySelector(".navbar-toggler");
            menuButton.click();
        }
    });
});