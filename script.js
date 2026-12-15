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
      if (img.classList.contains("portrait")) {
        img.hidden = true;
        const fallback = document.getElementById("portraitFallback");
        if (fallback) fallback.style.display = "grid";
      }
    }, { once: true });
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
    let lastAmbientFrame = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

      const amount = reducedMotion ? 18 : Math.min(38, Math.max(18, Math.floor(ambientWidth / 24)));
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

    function drawAmbient(timestamp = 0) {
      if (!reducedMotion && timestamp - lastAmbientFrame < 33) {
        ambientFrame = requestAnimationFrame(drawAmbient);
        return;
      }
      lastAmbientFrame = timestamp;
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

      if (!reducedMotion) ambientFrame = requestAnimationFrame(drawAmbient);
    }

    resizeAmbient();
    drawAmbient(0);
    window.addEventListener("resize", resizeAmbient, { passive: true });

    document.addEventListener("visibilitychange", () => {
      cancelAnimationFrame(ambientFrame);
      if (!document.hidden) drawAmbient(0);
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

  // Rich, bilingual project detail panels. All content is based on the portfolio entries.
  const projects = document.querySelectorAll(".projects .project");
  if (projects.length) {
    const dialog = document.createElement("dialog");
    dialog.className = "project-detail-dialog";
    dialog.setAttribute("aria-labelledby", "project-detail-title");
    document.body.appendChild(dialog);
    let lastOpenedCard = null;

    const projectDetails = [
      {
        technologies: ["Cisco Packet Tracer", "RIP", "Static Routing", "NAT"],
        technologiesAr: ["Cisco Packet Tracer", "RIP", "Static Routing", "NAT"],
        skills: [
          "Configuring routing scenarios",
          "Understanding packet forwarding",
          "Practicing network address translation"
        ],
        skillsAr: [
          "إعداد سيناريوهات التوجيه",
          "فهم آلية تمرير حزم البيانات",
          "التدرب على ترجمة عناوين الشبكة NAT"
        ],
        summaryAr: "مختبر أكاديمي لتطبيق مفاهيم التوجيه الثابت وRIP وNAT باستخدام Cisco Packet Tracer.",
        summaryEn: "An academic lab applying static routing, RIP and NAT concepts with Cisco Packet Tracer."
      },
      {
        technologies: ["IPv4", "TTL", "IP Protocol", "Packet Header"],
        technologiesAr: ["IPv4", "TTL", "IP Protocol", "Packet Header"],
        skills: [
          "Locating fields in an IPv4 header",
          "Identifying TTL and protocol values",
          "Reading source and destination IP addresses"
        ],
        skillsAr: [
          "تحديد الحقول داخل ترويسة IPv4",
          "استخراج قيم TTL وProtocol",
          "قراءة عنواني IP للمصدر والوجهة"
        ],
        summaryAr: "تحليل حقول ترويسة IPv4 والتركيز على TTL والبروتوكول وعناوين IP.",
        summaryEn: "An IPv4 header analysis focused on TTL, protocol and source/destination IP fields."
      },
      {
        technologies: ["SHA-256", "Cryptographic Hashing", "Data Integrity"],
        technologiesAr: ["SHA-256", "Cryptographic Hashing", "Data Integrity"],
        skills: [
          "Generating SHA-256 hashes",
          "Comparing hash outputs",
          "Understanding the avalanche effect and integrity"
        ],
        skillsAr: [
          "إنشاء قيم التجزئة باستخدام SHA-256",
          "مقارنة مخرجات التجزئة",
          "فهم تأثير الانهيار ومفهوم سلامة البيانات"
        ],
        summaryAr: "تجربة أكاديمية لفهم SHA-256 والتجزئة الرقمية وسلامة البيانات وتأثير الانهيار.",
        summaryEn: "An academic exercise exploring SHA-256, digital hashing, data integrity and the avalanche effect."
      }
    ];

    const closeDialog = () => {
      if (typeof dialog.close === "function" && dialog.open) dialog.close();
      else dialog.removeAttribute("open");
    };

    projects.forEach((card, index) => {
      const title = card.querySelector(".project-caption h3");
      const description = card.querySelector(".project-caption p");
      const category = card.querySelector(".project-caption label");
      const visual = card.querySelector(".project-visual");
      if (!title || !description) return;

      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute("aria-label", "View project details: " + title.textContent.trim());

      const openDetails = () => {
        lastOpenedCard = card;
        const details = projectDetails[index] || projectDetails[0];
        const isArabic = document.documentElement.lang === "ar";
        const safeTitle = title.textContent.trim();
        const safeCategory = category ? category.textContent.trim() : "PROJECT";
        dialog.replaceChildren();

        const shell = document.createElement("div");
        shell.className = "project-detail-shell";

        const top = document.createElement("div");
        top.className = "project-detail-top";
        if (visual) {
          const preview = visual.cloneNode(true);
          preview.classList.add("detail-project-visual");
          preview.setAttribute("aria-hidden", "true");
          top.appendChild(preview);
        }

        const meta = document.createElement("div");
        meta.className = "project-detail-meta";
        const kicker = document.createElement("small");
        kicker.className = "detail-kicker";
        kicker.textContent = "PROJECT / " + String(index + 1).padStart(2, "0") + " — " + safeCategory;
        kicker.setAttribute("dir", "ltr");

        const heading = document.createElement("h2");
        heading.id = "project-detail-title";
        heading.textContent = safeTitle;
        heading.setAttribute("dir", "ltr");

        const summary = document.createElement("p");
        summary.className = "detail-summary";
        summary.setAttribute("dir", isArabic ? "rtl" : "ltr");
        if (isArabic) {
          const mixedTerms = /(Cisco Packet Tracer|Static Routing|SHA-256|RIP|NAT|IPv4|TTL|Protocol|IP)/gi;
          let lastIndex = 0;
          let match;
          while ((match = mixedTerms.exec(details.summaryAr)) !== null) {
            summary.appendChild(document.createTextNode(details.summaryAr.slice(lastIndex, match.index)));
            const isolatedTerm = document.createElement("bdi");
            isolatedTerm.setAttribute("dir", "ltr");
            isolatedTerm.textContent = match[0];
            summary.appendChild(isolatedTerm);
            lastIndex = match.index + match[0].length;
          }
          summary.appendChild(document.createTextNode(details.summaryAr.slice(lastIndex)));
        } else {
          summary.textContent = details.summaryEn;
        }

        meta.append(kicker, heading, summary);
        top.appendChild(meta);

        const techSection = document.createElement("section");
        techSection.className = "detail-section";
        const techHeading = document.createElement("h3");
        techHeading.textContent = isArabic ? "التقنيات والمفاهيم" : "TECHNOLOGIES & CONCEPTS";
        const techList = document.createElement("div");
        techList.className = "detail-tags";
        (isArabic ? details.technologiesAr : details.technologies).forEach(item => {
          const tag = document.createElement("span");
          tag.textContent = item;
          techList.appendChild(tag);
        });
        techSection.append(techHeading, techList);

        const skillsSection = document.createElement("section");
        skillsSection.className = "detail-section";
        const skillsHeading = document.createElement("h3");
        skillsHeading.textContent = isArabic ? "المهارات التي يبرزها المشروع" : "SKILLS DEMONSTRATED";
        const skillsList = document.createElement("ul");
        (isArabic ? details.skillsAr : details.skills).forEach(item => {
          const li = document.createElement("li");
          li.textContent = item;
          skillsList.appendChild(li);
        });
        skillsSection.append(skillsHeading, skillsList);

        const actions = document.createElement("div");
        actions.className = "detail-actions";
        const skillsLink = document.createElement("a");
        skillsLink.className = "detail-action-primary";
        skillsLink.href = "#skills";
        skillsLink.textContent = isArabic ? "استكشف المهارات المرتبطة ↗" : "Explore related skills ↗";
        skillsLink.addEventListener("click", closeDialog);

        const contactLink = document.createElement("a");
        contactLink.className = "detail-action-secondary";
        contactLink.href = "#contact";
        contactLink.textContent = isArabic ? "تواصل حول المشروع" : "Discuss this project";
        contactLink.addEventListener("click", closeDialog);
        actions.append(skillsLink, contactLink);

        const close = document.createElement("button");
        close.type = "button";
        close.className = "detail-close";
        close.textContent = isArabic ? "إغلاق" : "Close";
        close.addEventListener("click", closeDialog);

        shell.append(top, techSection, skillsSection, actions, close);
        dialog.appendChild(shell);
        dialog.setAttribute("dir", isArabic ? "rtl" : "ltr");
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
      if (lastOpenedCard) lastOpenedCard.focus();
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


/* PHASE 2 — honest browser-side security and performance telemetry */
document.addEventListener("DOMContentLoaded", () => {
  const lang = () => document.documentElement.lang === "ar";
  const setMetric = (id, value, noteId, note, state) => {
    const valueNode = document.getElementById(id);
    const noteNode = document.getElementById(noteId);
    if (valueNode) {
      valueNode.textContent = value;
      valueNode.classList.toggle("metric-good", state === "good");
      valueNode.classList.toggle("metric-warn", state === "warn");
    }
    if (noteNode) noteNode.textContent = note;
  };
  const https = location.protocol === "https:";
  setMetric("metric-https", https ? "HTTPS ON" : "NOT HTTPS", "metric-https-note",
    https ? "Encrypted browser connection" : "Connection is not encrypted", https ? "good" : "warn");
  const cspMeta = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
  setMetric("metric-csp", cspMeta ? "META CSP" : "NOT FOUND", "metric-csp-note",
    cspMeta ? "Browser policy declared in page" : "No meta CSP detected", cspMeta ? "good" : "warn");
  const githubPages = location.hostname.endsWith("github.io");
  setMetric("metric-host", githubPages ? "GITHUB PAGES" : location.hostname, "metric-host-note",
    githubPages ? "Static site hosting" : "Current host", "good");
  const navEntry = performance.getEntriesByType("navigation")[0];
  if (navEntry) {
    const loadMs = Math.round(navEntry.loadEventEnd || navEntry.domContentLoadedEventEnd || 0);
    setMetric("metric-load", loadMs ? loadMs + " ms" : "—", "metric-load-note",
      "Measured in this browser session", loadMs && loadMs < 2500 ? "good" : "warn");
    setMetric("metric-total", loadMs ? loadMs + " ms" : "—", null, "", loadMs && loadMs < 2500 ? "good" : "warn");
  }
  const updated = document.getElementById("dashboard-updated");
  if (updated) updated.textContent = new Intl.DateTimeFormat(lang() ? "ar-IQ" : "en-GB", {
    dateStyle: "medium", timeStyle: "short"
  }).format(new Date());

  const paintObserver = (type, callback) => {
    if (!("PerformanceObserver" in window)) return;
    try {
      const observer = new PerformanceObserver(list => {
        const entries = list.getEntries();
        if (entries.length) callback(entries);
      });
      observer.observe({ type, buffered: true });
    } catch (_) { /* Metric not supported by this browser. */ }
  };
  paintObserver("largest-contentful-paint", entries => {
    const last = entries[entries.length - 1];
    const ms = Math.round(last.startTime);
    setMetric("metric-lcp", (ms / 1000).toFixed(2) + " s", null, "", ms <= 2500 ? "good" : "warn");
  });
  let clsValue = 0;
  paintObserver("layout-shift", entries => {
    entries.forEach(entry => { if (!entry.hadRecentInput) clsValue += entry.value; });
    setMetric("metric-cls", clsValue.toFixed(3), null, "", clsValue <= .1 ? "good" : "warn");
  });
  let inpValue = 0;
  paintObserver("event", entries => {
    entries.forEach(entry => {
      if (entry.interactionId && entry.duration > inpValue) inpValue = entry.duration;
    });
    if (inpValue) setMetric("metric-inp", Math.round(inpValue) + " ms", null, "", inpValue <= 200 ? "good" : "warn");
  });
  window.addEventListener("load", () => {
    const entry = performance.getEntriesByType("navigation")[0];
    if (!entry) return;
    const ms = Math.round(entry.loadEventEnd || entry.duration);
    if (ms) {
      setMetric("metric-load", ms + " ms", "metric-load-note", "Measured in this browser session", ms < 2500 ? "good" : "warn");
      setMetric("metric-total", ms + " ms", null, "", ms < 2500 ? "good" : "warn");
    }
  }, { once: true });
});
