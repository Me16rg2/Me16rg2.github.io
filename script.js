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

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (hero) {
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



  // ==================================
  // 10. SITE-WIDE AMBIENT CYBER LAYER
  // ==================================

  {
    const ambientCanvas = document.createElement("canvas");
    ambientCanvas.className = "ambient-canvas";
    ambientCanvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(ambientCanvas);

    const ambientCtx = ambientCanvas.getContext("2d");
    let ambientParticles = [];
    let ambientFrame = 0;
    let ambientWidth = 0;
    let ambientHeight = 0;
    let pointerLight = null;
    let pointerTargetX = window.innerWidth / 2;
    let pointerTargetY = window.innerHeight / 2;
    let pointerCurrentX = pointerTargetX;
    let pointerCurrentY = pointerTargetY;

    function resizeAmbient() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      ambientWidth = window.innerWidth;
      ambientHeight = window.innerHeight;
      ambientCanvas.width = ambientWidth * ratio;
      ambientCanvas.height = ambientHeight * ratio;
      ambientCanvas.style.width = ambientWidth + "px";
      ambientCanvas.style.height = ambientHeight + "px";
      ambientCtx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const amount = Math.min(58, Math.max(28, Math.floor(ambientWidth / 15)));
      ambientParticles = Array.from({ length: amount }, (_, index) => ({
        x: Math.random() * ambientWidth,
        y: Math.random() * ambientHeight,
        vx: (Math.random() - .5) * .34,
        vy: (Math.random() - .5) * .34,
        radius: Math.random() * 1.55 + .65,
        blue: index % 3 === 0,
        phase: Math.random() * Math.PI * 2
      }));
    }

    function drawAmbient() {
      ambientCtx.clearRect(0, 0, ambientWidth, ambientHeight);
      pointerCurrentX += (pointerTargetX - pointerCurrentX) * .075;
      pointerCurrentY += (pointerTargetY - pointerCurrentY) * .075;
      if (pointerLight) {
        pointerLight.style.setProperty("--pointer-x", pointerCurrentX + "px");
        pointerLight.style.setProperty("--pointer-y", pointerCurrentY + "px");
      }
      document.body.style.setProperty("--grid-shift-x", ((pointerCurrentX / Math.max(1, ambientWidth) - .5) * 10).toFixed(1) + "px");
      document.body.style.setProperty("--grid-shift-y", ((pointerCurrentY / Math.max(1, ambientHeight) - .5) * 10).toFixed(1) + "px");

      ambientParticles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -8 || p.x > ambientWidth + 8) p.vx *= -1;
        if (p.y < -8 || p.y > ambientHeight + 8) p.vy *= -1;

        const pulse = .48 + (Math.sin(Date.now() * .00145 + p.phase) + 1) * .24;
        const color = p.blue ? "91,174,255" : "225,190,119";

        // Soft halo makes each particle visible without becoming visually noisy.
        ambientCtx.save();
        ambientCtx.shadowBlur = p.blue ? 24 : 20;
        ambientCtx.shadowColor = `rgba(${color},.72)`;
        ambientCtx.beginPath();
        ambientCtx.arc(p.x, p.y, p.radius * 1.25, 0, Math.PI * 2);
        ambientCtx.fillStyle = `rgba(${color},${pulse})`;
        ambientCtx.fill();
        ambientCtx.restore();

        for (let next = index + 1; next < ambientParticles.length; next++) {
          const q = ambientParticles[next];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 184) {
            const alpha = .17 * (1 - distance / 184);
            const link = ambientCtx.createLinearGradient(p.x, p.y, q.x, q.y);
            link.addColorStop(0, `rgba(${color},${alpha})`);
            link.addColorStop(1, `rgba(${q.blue ? "91,174,255" : "225,190,119"},${alpha})`);
            ambientCtx.beginPath();
            ambientCtx.moveTo(p.x, p.y);
            ambientCtx.lineTo(q.x, q.y);
            ambientCtx.strokeStyle = link;
            ambientCtx.lineWidth = .9;
            ambientCtx.stroke();
          }
        }
      });

      ambientFrame = requestAnimationFrame(drawAmbient);
    }

    resizeAmbient();
    drawAmbient();
    window.addEventListener("resize", resizeAmbient, { passive: true });

    document.addEventListener("visibilitychange", () => {
      cancelAnimationFrame(ambientFrame);
      if (!document.hidden) drawAmbient();
    });

    // Interactive ambient light: mouse, trackpad, and touch screens.
    pointerLight = document.createElement("div");
    pointerLight.className = "pointer-light";
    pointerLight.setAttribute("aria-hidden", "true");
    document.body.appendChild(pointerLight);

    function movePointerLight(event) {
      if (typeof event.clientX !== "number" || typeof event.clientY !== "number") return;
      pointerTargetX = event.clientX;
      pointerTargetY = event.clientY;
      pointerLight.classList.add("pointer-light-active");
    }

    window.addEventListener("pointermove", movePointerLight, { passive: true });
    window.addEventListener("pointerdown", movePointerLight, { passive: true });

    // Hide only when a mouse leaves the page; touch users can reveal it again with a tap.
    document.documentElement.addEventListener("pointerleave", event => {
      if (event.pointerType === "mouse") pointerLight.classList.remove("pointer-light-active");
    });
  }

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
  
})();


/* === PREMIUM INTERACTION PASS === */
(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const interactiveCards = document.querySelectorAll(".service, .project, .skill-card");

  // Pointer-following blue/gold light works with mouse, stylus and touch.
  interactiveCards.forEach(card => {
    const moveSpot = event => {
      const rect = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
      card.style.setProperty("--spot-x", x + "px");
      card.style.setProperty("--spot-y", y + "px");
      card.classList.add("spot-active");
    };
    card.addEventListener("pointermove", moveSpot, { passive: true });
    card.addEventListener("pointerdown", moveSpot, { passive: true });
    card.addEventListener("pointerleave", () => card.classList.remove("spot-active"));
    card.addEventListener("blur", () => card.classList.remove("spot-active"), true);
  });

  // Open an accessible detail panel using the real title and description on each project card.
  const projects = document.querySelectorAll(".projects .project");
  if (projects.length) {
    const dialog = document.createElement("dialog");
    dialog.className = "project-detail-dialog";
    dialog.setAttribute("aria-labelledby", "project-detail-title");
    document.body.appendChild(dialog);

    const closeDialog = () => {
      if (typeof dialog.close === "function" && dialog.open) dialog.close();
    };

    projects.forEach((card, index) => {
      const title = card.querySelector(".project-caption h3");
      const description = card.querySelector(".project-caption p");
      const category = card.querySelector(".project-caption label");
      if (!title || !description) return;

      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute("aria-label", "View project details: " + title.textContent.trim());

      const openDetails = () => {
        const safeTitle = title.textContent.trim();
        const safeDescription = description.textContent.trim();
        const safeCategory = category ? category.textContent.trim() : "PROJECT";
        dialog.replaceChildren();

        const kicker = document.createElement("small");
        kicker.className = "detail-kicker";
        kicker.textContent = "PROJECT / " + String(index + 1).padStart(2, "0") + " — " + safeCategory;
        kicker.setAttribute("dir", "ltr");

        const heading = document.createElement("h2");
        heading.id = "project-detail-title";
        heading.textContent = safeTitle;
        heading.setAttribute("dir", "ltr");

        const body = document.createElement("p");
        body.textContent = safeDescription;
        body.setAttribute("dir", "ltr");

        const note = document.createElement("p");
        note.textContent = "This portfolio entry presents an academic project or practical learning exercise.";
        note.setAttribute("dir", "ltr");

        const close = document.createElement("button");
        close.type = "button";
        close.className = "detail-close";
        close.textContent = document.documentElement.lang === "ar" ? "إغلاق" : "Close";
        close.addEventListener("click", closeDialog);

        dialog.append(kicker, heading, body, note, close);
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      };

      card.addEventListener("click", openDetails);
      card.addEventListener("keydown", event => {
        if (event.target !== card) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openDetails();
        }
      });
    });

    dialog.addEventListener("click", event => {
      if (event.target === dialog) closeDialog();
    });
    dialog.addEventListener("close", () => {
      const active = document.activeElement;
      if (active && active.classList.contains("detail-close")) {
        const card = active.closest(".project");
        if (card) card.focus();
      }
    });
  }

  // Keep anchor navigation smooth without overriding reduced-motion preferences.
  if (!reducedMotion) {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener("click", event => {
        const target = document.querySelector(link.getAttribute("href"));
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", link.getAttribute("href"));
      });
    });
  }
})();
