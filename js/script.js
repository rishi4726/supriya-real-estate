
/* =========================================================
   SUPRIYA REAL ESTATE AGENCY
   Main JavaScript
   ========================================================= */


/* ================= HEADER ================= */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


/* ================= MOBILE MENU ================= */

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

menuBtn.addEventListener("click", () => {

    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});


/* Close mobile menu after clicking a link */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* ================= ACTIVE NAV LINK ================= */

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }

    });

});


/* ================= PROPERTY SEARCH ================= */

const searchBtn = document.getElementById("search-btn");

searchBtn.addEventListener("click", () => {

    const type = document.getElementById("property-type").value;
    const category = document.getElementById("property-category").value;
    const location = document.getElementById("property-location").value;

    if (!type && !category && !location) {

        alert("Please select your property requirements.");

        return;
    }

    /*
        This is currently a demo search.

        Later we can connect this to:
        - Property database
        - Search filters
        - Property listing page
        - MongoDB
    */

    document.getElementById("properties").scrollIntoView({
        behavior: "smooth"
    });

});


/* ================= FAVORITE BUTTON ================= */

const favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        if (icon.classList.contains("fa-regular")) {

            icon.classList.remove("fa-regular");
            icon.classList.add("fa-solid");

            button.classList.add("liked");

        } else {

            icon.classList.remove("fa-solid");
            icon.classList.add("fa-regular");

            button.classList.remove("liked");

        }

    });

});


/* ================= WHATSAPP ================= */

/*
    IMPORTANT:
    Replace the number below with your actual WhatsApp number.

    Example:
    const whatsappNumber = "919876543210";

    Don't use + or spaces.
*/

const whatsappNumber = "919324368326";
const whatsappBtn = document.getElementById("whatsapp-btn");

whatsappBtn.addEventListener("click", (event) => {

    event.preventDefault();

    if (!whatsappNumber) {

        alert("WhatsApp number will be added soon.");

        return;

    }

    const message =
        "Hello Supriya Real Estate Agency! I am interested in your property listings.";

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

});


/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(
    ".service-card, .property-card, .about-content, .about-image, .cta-content"
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* ================= IMAGE ERROR HANDLING ================= */

const images = document.querySelectorAll("img");

images.forEach(image => {

    image.addEventListener("error", () => {

        image.style.background =
            "linear-gradient(135deg, #111, #1b1b1b)";

        image.style.objectFit = "cover";

    });

});


/* ================= CURRENT YEAR ================= */

const footerYear = document.querySelector(".footer-bottom p");

if (footerYear) {

    footerYear.innerHTML =
        `© ${new Date().getFullYear()} Supriya Real Estate Agency. All Rights Reserved.`;

}


/* ================= CONSOLE ================= */

console.log(
    "%cSupriya Real Estate Agency",
    "color:#c9a227;font-size:20px;font-weight:bold;"
);

console.log(
    "%cLuxury Real Estate Website",
    "color:#aaa;font-size:12px;"
);
