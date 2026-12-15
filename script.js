document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("nav");
  const menuBtn = document.getElementById("menuBtn");
  const langBtn = document.getElementById("langBtn");
  const hero = document.querySelector(".hero");
  const roleElement = document.querySelector(".hero h2");

  let language = document.documentElement.lang || "ar";
  let typingTimer;
  let typingIndex = 0;

  // ==================================
  // 1. MOBILE NAVIGATION
  // ==================================

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const opened = nav.classList.toggle("active");
      menuBtn.setAttribute("aria-expanded", String(opened));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav) {
      nav.classList.remove("active");
    }
  });

  // ==================================
  // 2. LANGUAGE SWITCHING
  // ==================================

  function updateLanguage(lang) {
    language = lang;

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar][data-en]").forEach(element => {
      element.textContent = element.dataset[lang];
    });

    if (langBtn) {
      langBtn.textContent = lang === "ar" ? "EN" : "عربي";
    }

    startTyping();
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      updateLanguage(language === "ar" ? "en" : "ar");
    });
  }

  // ==================================
  // 3. TYPING ANIMATION
  // ==================================

  const roles = {
    ar: [
      "مهتم بالأمن السيبراني وتطوير الويب",
      "مهتم بالشبكات والتقنيات الرقمية",
      "شغوف بالبرمجة والتكنولوجيا"
    ],
    en: [
      "Cybersecurity & Web Enthusiast",
      "Networking & Technology Enthusiast",
      "Passionate about Programming"
    ]
  };

  function startTyping() {
    if (!roleElement) return;

    clearTimeout(typingTimer);
    typingIndex = 0;

    const words = roles[language];
    let charIndex = 0;
    let deleting = false;

    function type() {
      const current = words[typingIndex];

      roleElement.textContent = current.substring(0, charIndex);

      if (!deleting) {
        charIndex++;

        if (charIndex > current.length) {
          deleting = true;
          typingTimer = setTimeout(type, 1800);
          return;
        }
      } else {
        charIndex--;

        if (charIndex < 0) {
          deleting = false;
          typingIndex = (typingIndex + 1) % words.length;
          charIndex = 0;
        }
      }

      typingTimer = setTimeout(type, deleting ? 35 : 75);
    }

    type();
  }

  startTyping();

  // ==================================
  // 4. SCROLL REVEAL
  // ==================================

  const revealElements = document.querySelectorAll(
    ".section-title, .about-panel, .stat-card, .service, " +
    ".project, .timeline-item, .skill-card, .gallery-item, " +
    ".values-panel, .contact, .cv-section"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach(element => {
      element.classList.add("reveal");
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // ==================================
  // 5. ACTIVE NAVIGATION
  // ==================================

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && nav) {
          const id = entry.target.id;

          nav.querySelectorAll("a").forEach(link => {
            const active = link.getAttribute("href") === "#" + id;
            link.classList.toggle("active-link", active);
          });
        }
      });
    }, {
      threshold: 0.35
    });

    sections.forEach(section => sectionObserver.observe(section));
  }

  // ==================================
  // 6. 3D CARD EFFECT
  // ==================================

  const cards = document.querySelectorAll(
    ".service, .project, .skill-card, .stat-card"
  );

  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canHover && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cards.forEach(card => {
      card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -5;
        const rotateY = ((x / rect.width) - 0.5) * 5;

        card.style.transform =
          `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // ==================================
  // 7. CYBER PARTICLE BACKGROUND
  // ==================================

  if (
    hero &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const canvas = document.createElement("canvas");
    canvas.className = "cyber-canvas";
    canvas.setAttribute("aria-hidden", "true");

    hero.prepend(canvas);

    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationFrame;
    let width = 0;
    let height = 0;

    function resizeCanvas() {
      const rect = hero.getBoundingClientRect();

      width = rect.width;
      height = rect.height;

      const ratio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";

      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const count = Math.min(
        65,
        Math.max(20, Math.floor(width / 16))
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        size: Math.random() * 1.7 + 0.5
      }));
    }

    function drawParticles() {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(201,168,106,0.65)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 105) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle =
              `rgba(201,168,106,${0.12 * (1 - distance / 105)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      });

      animationFrame = requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    drawParticles();

    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrame);
      } else {
        cancelAnimationFrame(animationFrame);
        drawParticles();
      }
    });
  }

  // ==================================
  // 8. CURRENT YEAR
  // ==================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // ==================================
  // 9. IMAGE FALLBACK
  // ==================================

  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      img.classList.add("image-error");
    });
  });

});

/* PREMIUM GOLD SCROLL PROGRESS */
(() => {
    const oldBar = document.getElementById("scroll-progress");
    if (oldBar) oldBar.remove();

    const bar = document.createElement("div");
    bar.id = "scroll-progress";

    Object.assign(bar.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "0%",
        height: "5px",
        background: "#ffd700",
        boxShadow: "0 0 12px #ffd700",
        zIndex: "2147483647",
        pointerEvents: "none",
        transition: "width 0.08s linear"
    });

    document.body.appendChild(bar);

    function updateProgress() {
        const total =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress = total > 0
            ? (window.scrollY / total) * 100
            : 0;

        bar.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateProgress, {
        passive: true
    });

    window.addEventListener("resize", updateProgress);
    updateProgress();
  
/* PHASE 3 - PREMIUM 3D DIAMOND */

.portrait-frame {
    perspective: 1000px;
    transform-style: preserve-3d;
    filter: drop-shadow(0 0 18px rgba(50,150,255,.15));
}

.portrait-frame::before {
    border-width: 2px;
    border-color: rgba(75,190,255,.95);
    box-shadow:
        0 0 12px rgba(65,174,255,.65),
        0 0 35px rgba(65,174,255,.35),
        inset 0 0 15px rgba(65,174,255,.12);
    animation: diamond3D 12s linear infinite;
}

.portrait-frame::after {
    border-width: 1.5px;
    border-color: rgba(235,205,145,.9);
    box-shadow:
        0 0 15px rgba(201,168,106,.5),
        0 0 35px rgba(201,168,106,.2);
    animation: diamond3DReverse 18s linear infinite;
}

.portrait-frame .portrait {
    transition:
        transform .7s ease,
        box-shadow .7s ease;
    box-shadow:
        0 12px 35px rgba(0,0,0,.45),
        0 0 20px rgba(65,174,255,.22);
}

.portrait-frame:hover .portrait {
    transform: translateZ(15px) scale(1.025);
    box-shadow:
        0 15px 40px rgba(0,0,0,.5),
        0 0 35px rgba(65,174,255,.4);
}

@keyframes diamond3D {
    from {
        transform: rotate(45deg) rotateX(0deg);
    }
    50% {
        transform: rotate(225deg) rotateX(15deg);
    }
    to {
        transform: rotate(405deg) rotateX(0deg);
    }
}

@keyframes diamond3DReverse {
    from {
        transform: rotate(45deg) rotateY(0deg);
    }
    50% {
        transform: rotate(-135deg) rotateY(-15deg);
    }
    to {
        transform: rotate(-315deg) rotateY(0deg);
    }
}

@media (prefers-reduced-motion: reduce) {
    .portrait-frame::before,
    .portrait-frame::after {
        animation: none !important;
    }
}

})();
