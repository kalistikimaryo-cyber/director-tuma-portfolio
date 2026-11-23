// DIRECTOR TUMA PORTFOLIO

document.addEventListener("DOMContentLoaded", function () {

    const gallery = document.querySelector(".gallery");

    if (!gallery) {
        console.log("Gallery not found");
        return;
    }

    gallery.addEventListener("click", function (event) {

        if (event.target.tagName !== "IMG") return;

        // Create lightbox
        const lightbox = document.createElement("div");

        lightbox.className = "lightbox";

        const image = document.createElement("img");

        image.src = event.target.src;

        image.alt = event.target.alt;

        lightbox.appendChild(image);

        document.body.appendChild(lightbox);

        // Close when clicked
        lightbox.addEventListener("click", function () {
            lightbox.remove();
        });

    });

});
// SCROLL ANIMATIONS

const sections = document.querySelectorAll(
    ".about, .services, .portfolio, .contact"
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-section");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    observer.observe(section);
});