
document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling for navbar links
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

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


    // Navbar background on scroll
    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {
            navbar.classList.add("navbar-scrolled");
        } else {
            navbar.classList.remove("navbar-scrolled");
        }

    });


    // Animate elements when they enter viewport
    const animatedElements = document.querySelectorAll(
        ".event-card, .feature-box, .stat-box"
    );

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });


    animatedElements.forEach(function (element) {

        element.classList.add("hidden");

        observer.observe(element);

    });


    // Statistics counter animation
    const counters = document.querySelectorAll(".stat-box h2");

    const counterObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const counter = entry.target;

                const targetValue = parseInt(
                    counter.textContent.replace(/\D/g, "")
                );

                const suffix = counter.textContent.includes("+") ? "+" : "";

                let currentValue = 0;

                const increment = Math.max(
                    1,
                    Math.ceil(targetValue / 60)
                );

                const timer = setInterval(function () {

                    currentValue += increment;

                    if (currentValue >= targetValue) {

                        currentValue = targetValue;

                        clearInterval(timer);

                    }

                    counter.textContent = currentValue + suffix;

                }, 25);

                counterObserver.unobserve(counter);

            }

        });

    }, {
        threshold: 0.5
    });


    counters.forEach(function (counter) {

        counterObserver.observe(counter);

    });


    // Close mobile navbar after clicking a link
    const navbarMenu = document.querySelector(".navbar-collapse");

    const mobileLinks = document.querySelectorAll(".navbar-collapse .nav-link");

    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (navbarMenu.classList.contains("show")) {

                const navbarToggle = document.querySelector(".navbar-toggler");

                navbarToggle.click();

            }

        });

    });


    // Dynamic footer year
    const footerYear = document.querySelector(".footer-bottom p");

    if (footerYear) {

        footerYear.innerHTML =
            "&copy; " + new Date().getFullYear() +
            " TechFest Management System. All Rights Reserved.";

    }


    // Back to top button
    const backToTop = document.createElement("button");

    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

    backToTop.className = "back-to-top";

    backToTop.setAttribute("aria-label", "Back to top");

    document.body.appendChild(backToTop);


    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            backToTop.classList.add("active");

        } else {

            backToTop.classList.remove("active");

        }

    });


    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    console.log("TechFest website JavaScript loaded successfully.");

});
