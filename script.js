// ==================================
// MOHAMMED QASIM - PORTFOLIO SCRIPT
// ==================================

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE MENU
    const nav = document.getElementById("nav");
    const menuBtn = document.getElementById("menuBtn");

    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
        });
    });

    // CURRENT YEAR
    document.getElementById("year").textContent =
        new Date().getFullYear();

    // LANGUAGE SWITCHER
    let language = "ar";

    const langBtn = document.getElementById("langBtn");

    langBtn.addEventListener("click", () => {

        language = language === "ar" ? "en" : "ar";

        document.documentElement.lang = language;

        document.documentElement.dir =
            language === "ar" ? "rtl" : "ltr";

        document.body.dir =
            language === "ar" ? "rtl" : "ltr";

        document.querySelectorAll("[data-ar][data-en]")
            .forEach(element => {
                element.innerHTML = element.dataset[language];
            });

        langBtn.textContent =
            language === "ar" ? "EN" : "عربي";

    });

    // SCROLL REVEAL
    const revealElements = document.querySelectorAll(
        ".section-title, .about-panel, .service, .project, .contact"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // CLOSE MENU WITH ESCAPE
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            nav.classList.remove("active");
        }

    });

});
