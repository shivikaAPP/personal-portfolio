// ==========================
// Shivani Portfolio
// ==========================

console.log("Portfolio Loaded Successfully");

// Current Year
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        "© " + new Date().getFullYear() +
        " Shivani Maddheshiya | All Rights Reserved";
}

// Button Hover Effect
const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {

    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "translateY(-4px)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translateY(0)";
    });

});

// Navbar Shadow
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {

        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";

    } else {

        header.style.boxShadow = "none";

    }

});

// Fade Animation for Cards
const cards = document.querySelectorAll(
".skill-card, .project-card, .education-card, .resume-card, .contact-card"
);

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

console.log("JavaScript Loaded Successfully");
