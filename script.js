// Select Navbar
const navbar = document.getElementById("navbar");

// Change Navbar Color on Scroll
window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});