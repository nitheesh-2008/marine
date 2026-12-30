/* =========================================================
   Marine Natural Products & Drug Discovery Laboratory
   Shared layout, scroll effects, gallery and contact form
   ========================================================= */

/* ---------- CONFIG ---------------------------------------
   Contact form delivery. Messages are sent by FormSubmit
   (https://formsubmit.co) to the address below. The very first
   message triggers a one-time "Activate Form" email to this
   inbox; click it once and every later message arrives normally.
   After activation you can replace the email in formEndpoint
   with the random alias FormSubmit provides.
----------------------------------------------------------- */
const CONFIG = {
  contactEmail: "arucasmb@gmail.com",
  formEndpoint: "https://formsubmit.co/ajax/arucasmb@gmail.com"
};

(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page || "home";

  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>'
  };

  const NAV = [
    { id: "home", href: "index.html", label: "Home" },
    { id: "about", href: "about.html", label: "Our Story" },
    { id: "research", href: "research.html", label: "Research" },
    { id: "facility", href: "facility.html", label: "Facility" },
    { id: "projects", href: "projects.html", label: "Projects" },
    { id: "legacy", href: "legacy.html", label: "Achievements" },
    { id: "gallery", href: "gallery.html", label: "Gallery" },
    { id: "contact", href: "contact.html", label: "Contact" }
  ];

  const brand = `<a href="index.html" class="brand" aria-label="Marine Natural Products and Drug Discovery Laboratory, home">
      <img src="assets/img/logo.png" alt="" width="46" height="46">
      <span><strong>Marine Natural Products &amp; Drug Discovery Laboratory</strong><span>CAS in Marine Biology · Annamalai University</span></span>
    </a>`;

  /* ---------- Header ---------- */
  function buildHeader() {
    const links = NAV.map(n => `<a href="${n.href}"${n.id === page ? ' class="is-active" aria-current="page"' : ""}>${n.label}</a>`).join("");
    const header = document.createElement("header");
    header.className = "header";
    header.innerHTML = `
      <div class="header__inner">
        ${brand}
        <nav class="nav" aria-label="Main">${links}</nav>
        <img class="header__au" src="assets/img/annamalai-university-logo.webp" alt="Annamalai University" width="891" height="250">
        <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-nav"><span></span><span></span><span></span></button>
      </div>`;
    const mobile = document.createElement("nav");
    mobile.className = "mobile-nav";
    mobile.id = "mobile-nav";
    mobile.setAttribute("aria-label", "Mobile");
    mobile.innerHTML = links;
    document.body.prepend(mobile);
    document.body.prepend(header);

    const burger = $(".burger", header);
    const toggle = open => {
      const isOpen = open ?? !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", isOpen);
      burger.setAttribute("aria-expanded", isOpen);
      burger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      if (window.__lenis) isOpen ? window.__lenis.stop() : window.__lenis.start();
    };
    burger.addEventListener("click", () => toggle());
    addEventListener("keydown", e => e.key === "Escape" && toggle(false));
    addEventListener("resize", () => innerWidth > 1180 && toggle(false));
    return header;
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    const f = document.createElement("footer");
    f.className = "footer";
    f.innerHTML = `
      <div class="wrap">
        <div class="footer__grid">
          <div>
            ${brand}
            <p class="footer__about">Centre of Advanced Study in Marine Biology, Faculty of Marine Sciences, Annamalai University.<br>Marine discoveries. Scientific innovation. Human impact.</p>
          </div>
          <div>
            <h4>Laboratory</h4>
            <ul>${NAV.slice(1, 5).map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>More</h4>
            <ul>${NAV.slice(5).map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:${CONFIG.contactEmail}">${CONFIG.contactEmail}</a></li>
              <li>Parangipettai – 608 502<br>Tamil Nadu, India</li>
              <li><a href="https://scholar.google.com/citations?user=CXWPqIwAAAAJ&hl=en" target="_blank" rel="noopener">Google Scholar</a> · <a href="https://orcid.org/0000-0001-6299-8046" target="_blank" rel="noopener">ORCID</a></li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© ${new Date().getFullYear()} Marine Natural Products &amp; Drug Discovery Laboratory, Annamalai University</span>
          <button class="to-top" type="button">Back to top ↑</button>
        </div>
      </div>`;
    document.body.append(f);
    $(".to-top", f).addEventListener("click", () => scrollToY(0));
  }

  /* ---------- Smooth scroll ---------- */
  function smoothScroll() {
    if (reduce || typeof window.Lenis !== "function") return;
    const lenis = new window.Lenis({ duration: 1.1, smoothWheel: true });
    window.__lenis = lenis;
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  function scrollToY(y) {
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 });
    else scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }

  /* ---------- Reveal on scroll ---------- */
  function reveals() {
    $$("[data-stagger]").forEach(group => {
      const step = +group.dataset.stagger || 80;
      [...group.children].forEach((c, i) => {
        c.setAttribute("data-reveal", "");
        c.style.setProperty("--d", `${Math.min(i, 8) * step}ms`);
      });
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });
    $$("[data-reveal]").forEach(el => io.observe(el));
  }

  /* ---------- Counters ---------- */
  function counters() {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const el = en.target;
        const end = parseFloat(el.dataset.count);
        const dec = +(el.dataset.decimals || 0);
        const fmt = v => v.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
        if (reduce) { el.textContent = fmt(end); return; }
        const t0 = performance.now(), dur = 1600;
        const tick = t => {
          const p = Math.min(1, (t - t0) / dur);
          el.textContent = fmt(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    $$("[data-count]").forEach(el => io.observe(el));
  }

  /* ---------- Scroll state ---------- */
  function scrollFx(header) {
    const tl = $(".timeline");
    const bar = $(".timeline__bar");
    let ticking = false;
    const update = () => {
      ticking = false;
      header.classList.toggle("is-scrolled", scrollY > 8);
      if (bar) {
        const r = tl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * 0.75 - r.top) / r.height));
        bar.style.transform = `scaleY(${p})`;
      }
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- Gallery + lightbox ---------- */
  function gallery() {
    const grid = $("#gallery");
    if (!grid || !window.GALLERY) return;
    const data = window.GALLERY;
    grid.innerHTML = data.map((g, i) => `
      <figure class="m-item${g.video ? " m-item--video" : ""}" data-cat="${g.cat}" data-index="${i}" tabindex="0" role="button" aria-label="Open image ${i + 1}">
        <img src="${g.src}" alt="${g.alt}" loading="lazy">
        ${g.video ? `<span class="play">${I.play}</span>` : ""}
        ${g.caption ? `<figcaption>${g.caption}</figcaption>` : ""}
      </figure>`).join("");

    $$(".filter").forEach(f => {
      const c = f.dataset.filter === "all" ? data.length : data.filter(d => d.cat === f.dataset.filter).length;
      f.insertAdjacentHTML("beforeend", `<sup>${c}</sup>`);
      f.addEventListener("click", () => {
        $$(".filter").forEach(x => x.classList.toggle("is-active", x === f));
        const cat = f.dataset.filter;
        const items = $$(".m-item", grid);
        items.forEach(it => it.classList.add("is-fading"));
        setTimeout(() => {
          items.forEach(it => it.classList.toggle("is-hidden", !(cat === "all" || it.dataset.cat === cat)));
          requestAnimationFrame(() => items.forEach(it => it.classList.remove("is-fading")));
          window.__lenis?.resize?.();
          const top = $(".filters").getBoundingClientRect().top + scrollY - 100;
          if (scrollY > top) scrollToY(top);
        }, 250);
      });
    });

    document.body.insertAdjacentHTML("beforeend", `
      <div class="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer">
        <div class="lightbox__stage"></div>
        <button class="lightbox__btn lightbox__close" aria-label="Close">${I.close}</button>
        <button class="lightbox__btn lightbox__prev" aria-label="Previous">${I.prev}</button>
        <button class="lightbox__btn lightbox__next" aria-label="Next">${I.next}</button>
        <div class="lightbox__cap"></div>
      </div>`);
    const lb = $(".lightbox"), stage = $(".lightbox__stage", lb), cap = $(".lightbox__cap", lb);
    let idx = 0, list = [];
    const show = i => {
      idx = (i + list.length) % list.length;
      const g = data[list[idx]];
      stage.innerHTML = g.video
        ? `<video src="${g.video}" controls autoplay playsinline poster="${g.src}"></video>`
        : `<img src="${g.src}" alt="${g.alt}">`;
      cap.textContent = `${g.caption ? g.caption + " · " : ""}${idx + 1} / ${list.length}`;
    };
    const open = i => {
      list = $$(".m-item:not(.is-hidden)", grid).map(x => +x.dataset.index);
      lb.classList.add("is-open");
      window.__lenis?.stop();
      show(list.indexOf(i));
    };
    const close = () => { lb.classList.remove("is-open"); stage.innerHTML = ""; window.__lenis?.start(); };
    grid.addEventListener("click", e => { const it = e.target.closest(".m-item"); if (it) open(+it.dataset.index); });
    grid.addEventListener("keydown", e => { const it = e.target.closest(".m-item"); if (it && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); open(+it.dataset.index); } });
    $(".lightbox__close", lb).addEventListener("click", close);
    $(".lightbox__prev", lb).addEventListener("click", () => show(idx - 1));
    $(".lightbox__next", lb).addEventListener("click", () => show(idx + 1));
    lb.addEventListener("click", e => { if (e.target === lb || e.target === stage) close(); });
    addEventListener("keydown", e => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    let sx = 0;
    lb.addEventListener("touchstart", e => (sx = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
  }

  /* ---------- Contact form ---------- */
  function contactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const el = form.elements;
    const status = $(".form-status");
    const btn = $('button[type="submit"]', form);
    const label = $(".btn__label", btn);
    const labelText = label.textContent;
    const success = $(".success");
    const count = $(".field__count", form);
    const max = +el.message.getAttribute("maxlength");

    const rules = {
      name: v => v.trim().length >= 2 || "Please enter your name.",
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address.",
      message: v => v.trim().length >= 10 || "Please write a short message (at least 10 characters)."
    };
    const check = input => {
      const res = rules[input.name](input.value);
      const field = input.closest(".field");
      field.classList.toggle("is-invalid", res !== true);
      $(".field__err", field).textContent = res === true ? "" : res;
      input.setAttribute("aria-invalid", res !== true);
      return res === true;
    };
    ["name", "email", "message"].forEach(n => {
      el[n].addEventListener("blur", () => el[n].value && check(el[n]));
      el[n].addEventListener("input", () => el[n].closest(".field").classList.contains("is-invalid") && check(el[n]));
    });
    const upd = () => (count.textContent = `${el.message.value.length} / ${max}`);
    el.message.addEventListener("input", upd); upd();

    const setStatus = (text, type) => {
      status.className = "form-status" + (text ? ` is-show is-${type}` : "");
      status.textContent = text || "";
    };
    form.addEventListener("reset", () => setTimeout(() => {
      $$(".field", form).forEach(f => f.classList.remove("is-invalid"));
      $$(".field__err", form).forEach(e => (e.textContent = ""));
      upd(); setStatus("");
    }));

    form.addEventListener("submit", async e => {
      e.preventDefault();
      setStatus("");
      const inputs = [el.name, el.email, el.message];
      if (!inputs.map(check).every(Boolean)) { inputs.find(i => i.closest(".is-invalid"))?.focus(); return; }
      if (el._honey.value) return;

      const topics = $$("input[name=topic]:checked", form).map(i => i.value);
      const name = el.name.value.trim();
      const payload = {
        name,
        institution: el.institution.value.trim() || "—",
        email: el.email.value.trim(),
        enquiry_type: topics.join(", ") || "General enquiry",
        message: el.message.value.trim(),
        _subject: `Website enquiry: ${topics[0] || "General"} — ${name}`,
        _replyto: el.email.value.trim(),
        _template: "table",
        _captcha: "false"
      };

      btn.classList.add("is-loading");
      label.textContent = "Sending…";
      try {
        const res = await fetch(CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload)
        });
        const out = await res.json().catch(() => ({}));
        if (res.ok && (out.success === true || out.success === "true")) {
          form.reset();
          success.classList.add("is-show");
          $("button", success)?.focus();
        } else if (/activat/i.test(out.message || "")) {
          setStatus("Thank you. The enquiry form is being activated — please try again shortly or email us directly.", "info");
        } else {
          throw new Error(out.message || `HTTP ${res.status}`);
        }
      } catch (err) {
        console.warn("Contact form error:", err);
        setStatus(`Sorry, your message could not be sent. Please email ${CONFIG.contactEmail} directly.`, "error");
      } finally {
        btn.classList.remove("is-loading");
        label.textContent = labelText;
      }
    });
    $(".success button")?.addEventListener("click", () => { success.classList.remove("is-show"); el.name.focus(); });
  }

  /* ---------- Init ---------- */
  const header = buildHeader();
  buildFooter();
  gallery();
  smoothScroll();
  reveals();
  counters();
  scrollFx(header);
  contactForm();
})();
