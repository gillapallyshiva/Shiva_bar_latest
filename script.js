
document.addEventListener("DOMContentLoaded", function () {

    const hamburger = document.getElementById("hamburger");
    const mainNav = document.getElementById("mainNav");

    hamburger.addEventListener("click", function () {

        hamburger.classList.toggle("active");
        mainNav.classList.toggle("active");

        const isExpanded = hamburger.classList.contains("active");

        hamburger.setAttribute("aria-expanded", isExpanded);

    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {

        if (!hamburger.contains(event.target) &&
            !mainNav.contains(event.target)) {

            hamburger.classList.remove("active");
            mainNav.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");

        }

    });

    // Close menu after clicking a navigation link
    mainNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {
            hamburger.classList.remove("active");
            mainNav.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");
        });

    });

});
