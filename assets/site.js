/* GAP Architecture site script
   - Shared header + footer
   - Arabic / English toggle: Arabic is written in the HTML, English sits in data-en (text) or data-en-html (markup)
   - Image slots: <div class="ph" data-img="images/x.jpg"> shows the photo once that file exists
   - WhatsApp contact form */

const GAP = {
  phone1: "01156059055",
  phone2: "01011187376",
  wa: "201156059055",
  email: "gap.architectt@gmail.com",
  instagram: "https://www.instagram.com/gap.architecturee/",
  facebook: "https://www.facebook.com/profile.php?id=61581932537665"
};

// The GAP wordmark, redrawn as vector paths from the company logo. Colour comes from CSS (currentColor).
const GAP_LOGO_PATHS = '<path d="M440 290H626V377H388V545H515Q548 545 548 512V463H653V635H556V560L503 622Q492 635 470 635H345Q272 635 272 562V480Q272 460 288 440L390 305Q402 290 440 290Z"/><path d="M835 290H1394Q1505 290 1505 417Q1505 545 1394 545H1212V635H1115V463H1370Q1410 463 1410 420Q1410 377 1370 377H780V560L853 476Q865 463 885 463H1078V635H970V545H838L780 612V635H677V500Q677 482 690 466L792 310Q805 290 835 290Z"/>';
const GAP_LOGO = `<svg class="gap-logo" viewBox="262 280 1253 365" fill="currentColor" aria-hidden="true">${GAP_LOGO_PATHS}</svg>`;
window.GAP_LOGO = GAP_LOGO;
window.GAP_LOGO_PATHS = GAP_LOGO_PATHS;

const NAV = [
  ["index.html", "الرئيسية", "Home"],
  ["services.html", "خدماتنا", "Services"],
  ["projects.html", "مشاريعنا", "Projects"],
  ["about.html", "من نحن", "About"],
  ["contact.html", "تواصل معنا", "Contact"]
];

const ICON = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2Z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'
};
window.GAP_ICON = ICON;

function currentPage() {
  const p = location.pathname.split("/").pop();
  return p === "" ? "index.html" : p;
}

function buildHeader() {
  const here = currentPage();
  const links = NAV.map(([href, ar, en]) =>
    `<a href="${href}" data-en="${en}"${href === here ? ' aria-current="page"' : ""}>${ar}</a>`).join("");
  const el = document.createElement("header");
  el.className = "site-header";
  el.innerHTML = `
    <div class="wrap">
      <a class="logo" href="index.html" aria-label="GAP Architecture">${GAP_LOGO}</a>
      <nav class="nav" id="nav">${links}</nav>
      <div class="head-actions">
        <button class="lang" type="button" id="langBtn" aria-label="Switch language">EN</button>
        <a class="btn btn-primary" href="contact.html" data-en="Free consultation">احجز استشارة</a>
        <button class="menu-btn" type="button" id="menuBtn" aria-label="القائمة" aria-expanded="false" aria-controls="nav">${ICON.menu}</button>
      </div>
    </div>`;
  document.body.prepend(el);

  const nav = el.querySelector("#nav"), btn = el.querySelector("#menuBtn");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
}

function buildFooter() {
  const year = new Date().getFullYear();
  const el = document.createElement("footer");
  el.className = "site-footer";
  el.innerHTML = `
    <div class="wrap">
      <div class="foot-grid">
        <div style="display:grid;gap:14px;align-content:start">
          <a class="logo foot-logo" href="index.html" aria-label="GAP Architecture">${GAP_LOGO}</a>
          <p data-en="Architecture, interior design, finishing and site supervision. We design it, build it, and stay on site until handover.">عمارة وتصميم داخلي وتشطيب وإشراف. بنصمّم، وبننفّذ، وبنفضل في الموقع لحد التسليم.</p>
        </div>
        <div>
          <h4 data-en="Pages">الصفحات</h4>
          <ul>${NAV.map(([h, ar, en]) => `<li><a href="${h}" data-en="${en}">${ar}</a></li>`).join("")}</ul>
        </div>
        <div>
          <h4 data-en="Contact">تواصل</h4>
          <ul>
            <li><a class="ltr" href="tel:+2${GAP.phone1}">${GAP.phone1}</a></li>
            <li><a class="ltr" href="tel:+2${GAP.phone2}">${GAP.phone2}</a></li>
            <li><a class="ltr" href="mailto:${GAP.email}">${GAP.email}</a></li>
            <li><a href="${GAP.instagram}" target="_blank" rel="noopener">Instagram</a> · <a href="${GAP.facebook}" target="_blank" rel="noopener">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div class="foot-bottom">
        <span>© ${year} GAP Architecture</span>
        <span data-en="Design | Execution | Supervision">تصميم | تنفيذ | إشراف</span>
      </div>
    </div>`;
  document.body.appendChild(el);

  const wa = document.createElement("a");
  wa.className = "wa-float";
  wa.href = `https://wa.me/${GAP.wa}`;
  wa.target = "_blank"; wa.rel = "noopener";
  wa.setAttribute("aria-label", "WhatsApp");
  wa.innerHTML = ICON.wa;
  document.body.appendChild(wa);
}

/* ---------- Language ---------- */
function getLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "ar") return q;
  try { return localStorage.getItem("gap-lang") || "ar"; } catch (e) { return "ar"; }
}
function setLang(lang) {
  try { localStorage.setItem("gap-lang", lang); } catch (e) {}
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-en]").forEach(el => {
    if (!el.hasAttribute("data-ar")) el.setAttribute("data-ar", el.textContent);
    el.textContent = lang === "en" ? el.getAttribute("data-en") : el.getAttribute("data-ar");
  });
  document.querySelectorAll("[data-en-html]").forEach(el => {
    if (!el._ar) el._ar = el.innerHTML;
    el.innerHTML = lang === "en" ? el.getAttribute("data-en-html") : el._ar;
  });
  document.querySelectorAll("[data-en-ph]").forEach(el => {
    if (!el.hasAttribute("data-ar-ph")) el.setAttribute("data-ar-ph", el.placeholder);
    el.placeholder = lang === "en" ? el.getAttribute("data-en-ph") : el.getAttribute("data-ar-ph");
  });
  document.querySelectorAll("[data-en-val]").forEach(el => {
    if (!el.hasAttribute("data-ar-val")) el.setAttribute("data-ar-val", el.value);
    el.value = lang === "en" ? el.getAttribute("data-en-val") : el.getAttribute("data-ar-val");
  });
  document.querySelectorAll(".ph[data-label-en]").forEach(el => {
    if (!el.hasAttribute("data-label-ar")) el.setAttribute("data-label-ar", el.getAttribute("data-label"));
    el.setAttribute("data-label", lang === "en" ? el.getAttribute("data-label-en") : el.getAttribute("data-label-ar"));
  });
  const t = document.querySelector("meta[name='title-en']");
  if (t) {
    if (!root.dataset.titleAr) root.dataset.titleAr = document.title;
    document.title = lang === "en" ? t.content : root.dataset.titleAr;
  }
  const b = document.getElementById("langBtn");
  if (b) b.textContent = lang === "en" ? "عربي" : "EN";
}

/* ---------- Image slots ---------- */
function loadImages() {
  document.querySelectorAll(".ph[data-img]").forEach(ph => {
    const img = new Image();
    img.alt = ph.getAttribute("data-label") || "";
    img.decoding = "async";
    img.onload = () => { img.loading = "lazy"; ph.appendChild(img); ph.classList.add("loaded"); };
    img.src = ph.getAttribute("data-img");
  });
}

/* ---------- Project filters ---------- */
// Each project has its own filter bar, which only filters the gallery right after it.
function initFilters() {
  document.querySelectorAll(".filters").forEach(bar => {
    const gallery = bar.parentElement.querySelector(".gallery");
    if (!gallery) return;
    bar.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      bar.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      const f = b.dataset.filter;
      gallery.querySelectorAll(".proj").forEach(p => { p.hidden = !(f === "all" || p.dataset.cat === f); });
    });
  });
}

/* ---------- Full-screen photo viewer: click a project photo; arrows, swipe and Esc work ---------- */
function initLightbox() {
  const galleries = document.querySelectorAll(".gallery:not([data-no-zoom])");
  if (!galleries.length) return;
  const box = document.createElement("div");
  box.className = "lightbox";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.innerHTML = '<img alt=""><div class="lb-cap"></div><button class="lb-prev" type="button" aria-label="Previous">‹</button><button class="lb-next" type="button" aria-label="Next">›</button><button class="lb-close" type="button" aria-label="Close">×</button>';
  document.body.appendChild(box);
  const img = box.querySelector("img"), cap = box.querySelector(".lb-cap");
  let list = [], i = 0, last = null;

  const show = () => {
    const p = list[i];
    img.src = p.querySelector(".ph img").src;
    const h = p.querySelector("h3");
    img.alt = cap.textContent = h ? h.textContent : "";
    // In Arabic "previous" sits on the right, so the arrows point the other way
    const rtl = document.documentElement.dir === "rtl";
    box.querySelector(".lb-prev").textContent = rtl ? "›" : "‹";
    box.querySelector(".lb-next").textContent = rtl ? "‹" : "›";
  };
  const open = (p) => {
    list = [...p.closest(".gallery").querySelectorAll(".proj:not([hidden])")].filter(x => x.querySelector(".ph img"));
    i = Math.max(0, list.indexOf(p));
    last = document.activeElement;
    show();
    box.classList.add("open");
    document.documentElement.classList.add("lb-lock");
    box.querySelector(".lb-close").focus();
  };
  const close = () => {
    box.classList.remove("open");
    document.documentElement.classList.remove("lb-lock");
    if (last) last.focus();
  };
  const step = d => { if (!list.length) return; i = (i + d + list.length) % list.length; show(); };

  galleries.forEach(g => g.addEventListener("click", e => {
    const p = e.target.closest(".proj");
    if (!p || !p.querySelector(".ph img") || p.tagName === "A") return;
    open(p);
  }));
  box.addEventListener("click", e => {
    if (e.target.closest(".lb-close") || e.target === box) close();
    else if (e.target.closest(".lb-prev")) step(-1);
    else if (e.target.closest(".lb-next")) step(1);
  });
  document.addEventListener("keydown", e => {
    if (!box.classList.contains("open")) return;
    const rtl = document.documentElement.dir === "rtl";
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    if (e.key === "ArrowRight") step(rtl ? -1 : 1);
  });
  let x0 = null;
  box.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) < 40) return;
    const rtl = document.documentElement.dir === "rtl";
    step((dx < 0) !== rtl ? 1 : -1);
  });
}

/* ---------- Contact form → WhatsApp ---------- */
function initForm() {
  const form = document.getElementById("leadForm");
  if (!form) return;

  // Prefill from the home page "start your project" bar
  const q = new URLSearchParams(location.search);
  if (q.get("service")) {
    const sel = form.elements.service;
    const opt = [...sel.options].find(o => o.textContent.trim() === q.get("service"));
    if (opt) sel.value = opt.value;
  }
  if (q.get("area")) form.elements.area.value = q.get("area");
  const extra = [];
  const en = document.documentElement.lang === "en";
  if (q.get("type")) extra.push((en ? "Unit: " : "نوع الوحدة: ") + q.get("type"));
  if (q.get("state")) extra.push((en ? "Condition: " : "حالة الشقة: ") + q.get("state"));
  if (extra.length && !form.elements.msg.value) form.elements.msg.value = extra.join("\n");

  form.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(form);
    const en = document.documentElement.lang === "en";
    const lines = en ? [
      "Hello GAP Architecture, I'd like a consultation.",
      `Name: ${d.get("name")}`, `Phone: ${d.get("phone")}`,
      `Service: ${d.get("service")}`, `Area: ${d.get("area") || "-"} m²`,
      `Location: ${d.get("location") || "-"}`, `Details: ${d.get("msg") || "-"}`
    ] : [
      "السلام عليكم، عايز استشارة من GAP Architecture.",
      `الاسم: ${d.get("name")}`, `الموبايل: ${d.get("phone")}`,
      `الخدمة: ${d.get("service")}`, `المساحة: ${d.get("area") || "-"} م²`,
      `المكان: ${d.get("location") || "-"}`, `تفاصيل: ${d.get("msg") || "-"}`
    ];
    window.open(`https://wa.me/${GAP.wa}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  });
}

// A refresh always starts from the top of the page (the browser would otherwise jump back to where you were).
// A link to a section (projects.html#apartment-2) still lands on that section.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.addEventListener("load", () => {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
});

document.addEventListener("DOMContentLoaded", () => {
  const photoTop = document.querySelector(".hero, .tour");
  if (photoTop) document.body.classList.add("has-photo-hero");
  buildHeader();
  // The header is part of the top of the page: it never turns into a solid bar that follows you down.
  // On the home page it lives inside the tour, so it stays over the photos and leaves when the tour ends.
  const stage = document.getElementById("stage");
  if (stage) stage.appendChild(document.querySelector(".site-header"));
  buildFooter();
  setLang(getLang());
  document.getElementById("langBtn").addEventListener("click", () =>
    setLang(document.documentElement.lang === "en" ? "ar" : "en"));
  loadImages();
  initFilters();
  initLightbox();
  initForm();
});
