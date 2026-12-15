/* Yolosoftwares — shared nav, footer, and scroll reveal */

(function () {
  const NAV_LINKS = [
    { href: "index.html", label: "Home" },
    { href: "services.html", label: "Services" },
    { href: "work.html", label: "Work" },
    { href: "about.html", label: "About" },
    { href: "contact.html", label: "Contact" },
  ];

  function currentPage() {
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    return path === "" ? "index.html" : path;
  }

  function renderNav() {
    const mount = document.querySelector("[data-nav]");
    if (!mount) return;
    const active = currentPage();
    mount.innerHTML = `
      <nav class="nav">
        <div class="nav-inner">
          <a href="index.html" class="nav-brand" aria-label="Yolosoftwares home">
            <img src="assets/yolo-logo.png" alt="Yolosoftwares logo" />
            <div>
              Yolosoftwares
              <small>you only launch once</small>
            </div>
          </a>
          <ul class="nav-links">
            ${NAV_LINKS.map(l => `
              <li><a href="${l.href}" class="${l.href === active ? "active" : ""}">${l.label}</a></li>
            `).join("")}
          </ul>
          <div class="nav-cta">
            <a href="contact.html" class="btn btn--primary">
              Email us
              <svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
          </div>
          <button class="hamburger" aria-label="Open menu" data-menu-toggle><span></span></button>
        </div>
      </nav>
    `;

    // mobile menu
    const btn = mount.querySelector("[data-menu-toggle]");
    const links = mount.querySelector(".nav-links");
    const cta = mount.querySelector(".nav-cta");
    if (btn) {
      btn.addEventListener("click", () => {
        links.classList.toggle("open");
        cta.classList.toggle("open");
      });
    }
  }

  function renderFooter() {
    const mount = document.querySelector("[data-footer]");
    if (!mount) return;
    mount.innerHTML = `
      <footer class="footer">
        <div class="wrap">
          <div class="footer-top">
            <div class="footer-brand">
              <h3>Let's launch<br/>something loud.</h3>
              <p>Yolosoftwares is a software studio for founders who'd rather ship than stall. Web apps, mobile apps, SaaS, landing pages.</p>
              <div style="margin-top:20px; display:flex; gap:10px; flex-wrap:wrap;">
                <a href="contact.html" class="btn btn--primary">Email us</a>
              </div>
            </div>
            <div class="footer-col">
              <h5>Studio</h5>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="work.html">Work</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h5>Services</h5>
              <ul>
                <li><a href="services.html#web">Web apps</a></li>
                <li><a href="services.html#mobile">Mobile apps</a></li>
                <li><a href="services.html#saas">SaaS builds</a></li>
                <li><a href="services.html#landing">Landing pages</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h5>Say hi</h5>
              <ul>
                <li><a href="mailto:hello@yolosoftwares.com">hello@yolosoftwares.com</a></li>
                <li><a href="#">Twitter / X</a></li>
                <li><a href="#">LinkedIn</a></li>
                <li><a href="#">Instagram</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <div>© <span data-year></span> Yolosoftwares. <span class="hand">You only launch once.</span></div>
            <div>Built with too much coffee ☕</div>
          </div>
        </div>
      </footer>
    `;
    const y = mount.querySelector("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  }

  function scrollReveal() {
    const els = document.querySelectorAll(".reveal");
    // Immediately reveal anything already in the viewport on load
    const inView = (el) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.95 && r.bottom > 0;
    };
    els.forEach(el => { if (inView(el)) el.classList.add("in"); });

    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    els.forEach(el => { if (!el.classList.contains("in")) io.observe(el); });

    // Safety net: after 2s, force-reveal anything still hidden
    setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach(el => el.classList.add("in"));
    }, 2000);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNav();
    renderFooter();
    scrollReveal();
  });
})();
