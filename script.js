
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menuBtn");
  const langBtn = document.getElementById("langBtn");

  // Mobile navigation
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.classList.toggle("active");
      menuBtn.setAttribute(
        "aria-expanded",
        nav.classList.contains("active")
      );
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Current year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Arabic / English
  let language = "ar";

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      language = language === "ar" ? "en" : "ar";

      document.documentElement.lang = language;
      document.documentElement.dir =
        language === "ar" ? "rtl" : "ltr";

      document.querySelectorAll("[data-ar][data-en]")
        .forEach(element => {
          element.innerHTML = element.dataset[language];
        });

      langBtn.textContent =
        language === "ar" ? "EN" : "عربي";
    });
  }

  // Scroll reveal
  const elements = document.querySelectorAll(
    ".section-title, .about-panel, .service, .project, .contact, .cv-section"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(element => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    elements.forEach(element => element.classList.add("visible"));
  }

  // Escape closes mobile menu
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav) {
      nav.classList.remove("active");
    }
  });
});
