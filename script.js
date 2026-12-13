// Enables the scroll-reveal styles only when JavaScript is running
document.documentElement.classList.add("js");


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {

    navbar.classList.toggle("active");

    const isOpen = navbar.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);

});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".navbar a").forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// HIGHLIGHT CURRENT SECTION IN NAV

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

const navObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }

    });

}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach(function (section) {
    navObserver.observe(section);
});


// FADE IN SECTIONS ON SCROLL

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });

}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
});


// PORTFOLIO: HIDE ITEMS WHOSE PHOTO IS MISSING

document.querySelectorAll(".gallery-item img").forEach(function (img) {
    img.addEventListener("error", function () {
        img.closest(".gallery-item").remove();
    });
});


// PORTFOLIO: CATEGORY FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const filter = button.dataset.filter;

        filterButtons.forEach(function (b) {
            b.classList.toggle("active", b === button);
        });

        document.querySelectorAll(".gallery-item").forEach(function (item) {
            const show = filter === "all" || item.dataset.category === filter;
            item.classList.toggle("is-hidden", !show);
        });

    });

});


// PORTFOLIO: LIGHTBOX

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
let currentIndex = 0;

function visibleImages() {
    return Array.from(document.querySelectorAll(".gallery-item:not(.is-hidden) img"));
}

function showImage(index) {
    const images = visibleImages();
    if (!images.length) return;

    currentIndex = (index + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
    lightboxImg.alt = images[currentIndex].alt;
}

function openLightbox(img) {
    const images = visibleImages();
    showImage(images.indexOf(img));
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
}

document.querySelector(".gallery-container").addEventListener("click", function (e) {
    if (e.target.tagName === "IMG") {
        openLightbox(e.target);
    }
});

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", function () { showImage(currentIndex - 1); });
document.getElementById("lightbox-next").addEventListener("click", function () { showImage(currentIndex + 1); });

lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    if (e.key === "ArrowRight") showImage(currentIndex + 1);
});


// ENQUIRY FORM: OPEN WHATSAPP WITH THE MESSAGE FILLED IN

const enquiryForm = document.getElementById("enquiry-form");

enquiryForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const data = new FormData(enquiryForm);

    const lines = [
        "Hello Aira Photography, I'd like to make an enquiry.",
        "",
        "Name: " + data.get("name"),
        "Type of shoot: " + data.get("type")
    ];

    if (data.get("date")) lines.push("Preferred date: " + data.get("date"));
    if (data.get("message")) lines.push("Details: " + data.get("message"));

    const url = "https://wa.me/" + enquiryForm.dataset.whatsapp +
                "?text=" + encodeURIComponent(lines.join("\n"));

    window.open(url, "_blank", "noopener");

});


// HEADER: SHRINK SLIGHTLY AFTER SCROLLING

const siteHeader = document.querySelector(".header");

function updateHeader() {
    siteHeader.classList.toggle("scrolled", window.scrollY > 40);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });


// ABOUT: IF THE PHOTO IS MISSING, CENTRE THE TEXT INSTEAD

const aboutPhoto = document.querySelector(".about-photo img");

if (aboutPhoto) {
    aboutPhoto.addEventListener("error", function () {
        const inner = aboutPhoto.closest(".about-inner");
        aboutPhoto.closest(".about-photo").remove();
        inner.classList.add("no-photo");
    });
}


// SERVICES: "ENQUIRE" PRE-SELECTS THE SHOOT TYPE IN THE FORM

document.querySelectorAll(".service-link").forEach(function (link) {

    link.addEventListener("click", function () {

        const select = document.getElementById("enq-type");

        if (select) {
            select.value = link.dataset.type;
        }

    });

});