/* =========================================
   HRMS JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (navbar && navLinks) {

        // Create hamburger menu dynamically
        const menuButton = document.createElement("button");

        menuButton.className = "menu-toggle";
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");

        menuButton.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;

        navbar.appendChild(menuButton);

        // Open and close menu
        menuButton.addEventListener("click", function () {

            navLinks.classList.toggle("show");
            menuButton.classList.toggle("open");

            const isOpen = navLinks.classList.contains("show");

            menuButton.setAttribute("aria-expanded", isOpen);

        });

        // Close menu after clicking a link
        const links = navLinks.querySelectorAll("a");

        links.forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("show");
                menuButton.classList.remove("open");

                menuButton.setAttribute("aria-expanded", "false");

            });

        });

        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            if (
                !navbar.contains(event.target) &&
                navLinks.classList.contains("show")
            ) {

                navLinks.classList.remove("show");
                menuButton.classList.remove("open");

                menuButton.setAttribute("aria-expanded", "false");

            }

        });

    }


    // =====================================
    // 2. SCROLL REVEAL ANIMATIONS
    // =====================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .feature-card, .step-card, .portal-card, .cta"
    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

    });

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("active");

        });

    }


    // =====================================
    // 3. ACTIVE NAVBAR LINK
    // =====================================

    const sections = document.querySelectorAll(
        "section[id], footer[id]"
    );

    const navigationLinks = document.querySelectorAll(
        ".nav-links a"
    );

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 130;

            if (window.scrollY >= sectionTop) {

                currentSection = section.getAttribute("id");

            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (
                link.getAttribute("href") === "#" + currentSection
            ) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();


    // =====================================
    // 4. SMOOTH SCROLLING
    // =====================================

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        });

    });


    // =====================================
    // 5. PREVENT ANIMATION FLASH
    // =====================================

    document.body.classList.add("page-loaded");

    console.log("HRMS Website Loaded Successfully!");

});