/* ==========================================================================
   TEJAS UPADHYAY PORTFOLIO — INTERACTIVE ANIMATIONS & LOGIC
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Year in Footer */
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* 2. Preloader Curtain */
  const preloader = document.getElementById("preloader");
  const preloaderBar = document.getElementById("preloaderBar");
  const preloaderPercent = document.getElementById("preloaderPercent");

  const revealHeroItems = () => {
    document.querySelectorAll(".reveal-hero").forEach((el, idx) => {
      setTimeout(() => el.classList.add("is-visible"), idx * 90);
    });
  };

  if (preloader && !prefersReducedMotion) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 22) + 14;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        if (preloaderBar) preloaderBar.style.width = "100%";
        if (preloaderPercent) preloaderPercent.textContent = "100%";
        setTimeout(() => {
          preloader.classList.add("done");
          revealHeroItems();
        }, 220);
      } else {
        if (preloaderBar) preloaderBar.style.width = `${progress}%`;
        if (preloaderPercent) preloaderPercent.textContent = `${progress}%`;
      }
    }, 65);
  } else {
    if (preloader) preloader.classList.add("done");
    revealHeroItems();
  }

  /* 3. Typewriter Effect */
  const typewriterEl = document.getElementById("typewriterText");
  const roles = [
    "Technical Support Engineer",
    "GIGW Compliance & CMS Specialist",
    "Healthcare IT & SQL Analyst",
    "HTML5, CSS3 & Bootstrap Developer"
  ];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  const tickTypewriter = () => {
    if (!typewriterEl) return;
    const current = roles[roleIdx];
    if (isDeleting) {
      charIdx--;
      typewriterEl.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickTypewriter, 350);
        return;
      }
      setTimeout(tickTypewriter, 36);
    } else {
      charIdx++;
      typewriterEl.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        isDeleting = true;
        setTimeout(tickTypewriter, 1900);
        return;
      }
      setTimeout(tickTypewriter, 62);
    }
  };

  if (prefersReducedMotion && typewriterEl) {
    typewriterEl.textContent = roles[0];
  } else {
    setTimeout(tickTypewriter, 750);
  }

  /* 4. Scroll Progress Bar, Navbar State & Timeline Rail Fill */
  const scrollProgress = document.getElementById("scrollProgress");
  const mainNavbar = document.getElementById("mainNavbar");
  const timelineWrapper = document.getElementById("timelineWrapper");
  const timelineRailFill = document.getElementById("timelineRailFill");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (mainNavbar) mainNavbar.classList.toggle("scrolled", scrollTop > 40);

    if (timelineWrapper && timelineRailFill) {
      const rect = timelineWrapper.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.65;
      const total = rect.height;
      const progressed = Math.min(total, Math.max(0, viewMid - rect.top));
      const railPct = total > 0 ? (progressed / total) * 100 : 0;
      timelineRailFill.style.height = `${railPct}%`;
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* 5. IntersectionObserver: Scroll Reveals, Skill Bars & Counters */
  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    if (prefersReducedMotion) {
      el.textContent = target;
      return;
    }
    const duration = 1100;
    const startTime = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add("is-visible");
          entry.target.querySelectorAll(".skill-fill").forEach((bar) => {
            bar.style.width = `${bar.dataset.width || 0}%`;
          });
        }, delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal-up").forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll(".counter").forEach((el) => counterObserver.observe(el));

  /* 6. Interactive Skill Filter Tabs */
  const filterButtons = document.querySelectorAll("[data-skill-filter]");
  const skillItems = document.querySelectorAll(".skill-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.skillFilter;

      skillItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !match);
        if (match) {
          item.classList.add("is-visible");
          item.querySelectorAll(".skill-fill").forEach((bar) => {
            bar.style.width = `${bar.dataset.width || 0}%`;
          });
        }
      });
    });
  });

  /* 7. 3D Tilt & Mouse Glow on Cards */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 9;
        const rotateX = ((y / rect.height) - 0.5) * -9;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
      });
    });
  }

  /* 8. Custom Smooth Cursor (Desktop Pointer Only) */
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");

  if (cursorDot && cursorRing && window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion) {
    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;
    let cursorVisible = false;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      if (!cursorVisible) {
        cursorVisible = true;
        cursorDot.style.opacity = "1";
        cursorRing.style.opacity = "1";
      }
    });

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);

    document.querySelectorAll("a, button, .hobby-pill, .sys-pill").forEach((interactive) => {
      interactive.addEventListener("mouseenter", () => cursorRing.classList.add("hovered"));
      interactive.addEventListener("mouseleave", () => cursorRing.classList.remove("hovered"));
    });
  }

  /* 9. Interactive Canvas Constellation Background */
  const canvas = document.getElementById("bgNetworkCanvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: null, y: null };

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    const nodeCount = Math.min(55, Math.floor((width * height) / 26000));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1
    }));

    const renderCanvas = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(200, 241, 105, 0.5)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(56, 217, 169, ${(1 - dist / 140) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          const mdx = n.x - mouse.x;
          const mdy = n.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 160) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(255, 107, 61, ${(1 - mdist / 160) * 0.28})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(renderCanvas);
    };
    requestAnimationFrame(renderCanvas);
  }

  /* 10. Project Modal Hydration */
  const projectData = {
    whh: {
      badge: "MCA CAPSTONE PROJECT",
      title: "Web Base Search Engine Portal (Web Helping Hand)",
      summary:
        "Designed and built a web-based search and discovery portal that bridges users searching for specific local or professional services with skilled and experienced service providers.",
      highlights: [
        "Dynamic service provider search and category-driven discovery interface.",
        "Responsive multi-device front-end crafted using Bootstrap, HTML5, CSS3, and JavaScript.",
        "Server-side business logic powered by PHP running on WampServer.",
        "Relational MySQL database storing user queries, provider profiles, and service listings."
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "PHP", "MySQL", "WampServer"]
    },
    hms: {
      badge: "BCA CAPSTONE PROJECT",
      title: "Hospital Management System",
      summary:
        "Built a comprehensive clinical operations desktop/web suite to streamline core hospital workflows across patient intake, diagnostics, pharmacy inventory, and surgical scheduling.",
      highlights: [
        "OPD (Outpatient Department) registration, consultation tracking, and billing.",
        "IPD (Inpatient Department) bed allocation, ward tracking, and discharge records.",
        "Investigation module for diagnostic test orders and lab report management.",
        "Pharmacy module for medicine dispensing and inventory tracking.",
        "Surgery module for operation theatre scheduling and clinical documentation."
      ],
      stack: [".NET Framework 4", "Visual Studio 2010", "MS-SQL Server 2008", "OPD / IPD / Pharmacy"]
    }
  };

  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("projectModalLabel");
  const modalSummary = document.getElementById("modalSummary");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalStack = document.getElementById("modalStack");

  document.querySelectorAll(".inspect-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.project;
      const data = projectData[key];
      if (!data) return;

      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalSummary.textContent = data.summary;
      modalHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join("");
      modalStack.innerHTML = data.stack.map((tech) => `<span class="tech-tag">${tech}</span>`).join("");
    });
  });

  /* 11. Toast Helper & Copy Buttons */
  const toastEl = document.getElementById("liveToast");
  const toastMsg = document.getElementById("toastMessage");
  const toastInstance = toastEl ? new bootstrap.Toast(toastEl, { delay: 2600 }) : null;

  const showToast = (msg) => {
    if (!toastInstance || !toastMsg) return;
    toastMsg.textContent = msg;
    toastInstance.show();
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied "${value}" to clipboard!`);
      } catch {
        showToast(`Value: ${value}`);
      }
    });
  });

  /* 12. Contact Form Validation & Submit */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        e.stopPropagation();
        contactForm.classList.add("was-validated");
        return;
      }

      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();

      const mailtoLink = `mailto:tejasupadhyay009@gmail.com?subject=${encodeURIComponent(
        `[Portfolio] ${subject}`
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

      showToast(`Thanks ${name}! Opening your mail client to send to Tejas.`);
      contactForm.reset();
      contactForm.classList.remove("was-validated");
      window.location.href = mailtoLink;
    });
  }

  /* 13. Collapse Mobile Nav on Link Click */
  const navbarCollapse = document.getElementById("navbarContent");
  document.querySelectorAll("#mainNavbar .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });
});
