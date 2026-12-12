/* ALIREZA — tiny vanilla helpers (no dependencies) */
(() => {
  "use strict";

  const nav = document.getElementById("nav");
  const links = document.getElementById("links");
  const menuBtn = document.getElementById("menu-toggle");
  const menuIcon = document.getElementById("menu-icon");
  const progress = document.getElementById("progress");

  /* ---------- nav state + scroll progress ---------- */
  const onScroll = () => {
    const y = window.scrollY || 0;
    nav?.classList.toggle("scrolled", y > 12);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  const setMenu = (open) => {
    if (!links || !menuBtn) return;
    links.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "بستن منو" : "باز کردن منو");
    menuIcon?.querySelector("use")?.setAttribute("href", open ? "#i-x" : "#i-menu");
  };

  menuBtn?.addEventListener("click", () => {
    setMenu(!links.classList.contains("open"));
  });

  links?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setMenu(false);
  });

  document.addEventListener("click", (e) => {
    if (!links?.classList.contains("open")) return;
    if (links.contains(e.target) || menuBtn?.contains(e.target)) return;
    setMenu(false);
  });

  /* ---------- reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- project filter ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");

  const applyFilter = (filter) => {
    cards.forEach((card) => {
      const cats = (card.dataset.cats || "").split(/\s+/).filter(Boolean);
      const show = filter === "all" || cats.includes(filter);
      card.classList.toggle("is-hidden", !show);
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      applyFilter(filter);
    });
  });

  /* ---------- cursor spotlight on cards ---------- */
  const spotlightTargets = document.querySelectorAll(".project-card, .skill");
  spotlightTargets.forEach((card) => {
    card.addEventListener(
      "pointermove",
      (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      },
      { passive: true }
    );
  });

  /* ---------- footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
