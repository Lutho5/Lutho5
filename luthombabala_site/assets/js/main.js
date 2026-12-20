/* Renders the shared header/footer and each page's content from content.js */
(function () {
  const S = window.SITE || SITE;
  const page = document.body.dataset.page || "home";
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const NAV = [
    ["home", "index.html", S.artistName],
    ["biography", "biography.html", "Biography"],
    ["critics", "critics.html", "Critics"],
    ["exhibitions", "exhibitions.html", "Exhibitions"],
    ["gallery", "gallery.html", "Gallery"],
    ["press", "press.html", "Press"],
    ["news", "news.html", "News"],
    ["contacts", "contacts.html", "Contacts"],
  ];

  const icons = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v6h4v-6h3l.5-4h-3.5V9c0-.6.4-1 1-1z"/></svg>',
  };

  const art = (src, label, cls = "") =>
    src
      ? `<img class="${cls}" src="${esc(src)}" alt="${esc(label)}" loading="lazy">`
      : `<div class="placeholder ${cls}"><span>${esc(label)}</span></div>`;

  /* ---------- header & footer ---------- */
  const logo = S.logoImage ? `<img src="${esc(S.logoImage)}" alt="${esc(S.artistName)}">` : `<span>${esc(S.logoText)}</span>`;
  const socials = `
    <a href="${esc(S.social.facebook)}" target="_blank" rel="noopener" aria-label="Facebook">${icons.facebook}</a>
    <a href="${esc(S.social.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${icons.instagram}</a>`;

  document.getElementById("site-header").innerHTML = `
    <a class="logo" href="index.html">${logo}</a>
    <button class="burger" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav class="nav">
      ${NAV.map(([id, href, label]) => `<a href="${href}" class="${id === page ? "active" : ""}">${esc(label)}</a>`).join("")}
    </nav>
    <div class="social">${socials}</div>`;

  document.querySelector(".burger").addEventListener("click", () => document.body.classList.toggle("menu-open"));

  document.getElementById("site-footer").innerHTML = `
    <div class="social">${socials}</div>
    <p>© ${new Date().getFullYear()} ${esc(S.artistName)} — ${esc(S.tagline)} — All rights reserved</p>`;

  /* ---------- pages ---------- */
  const main = document.getElementById("content");
  const title = (t, sub = "") => `<header class="page-title"><h1>${esc(t)}</h1>${sub ? `<p>${esc(sub)}</p>` : ""}<div class="ornament">✦</div></header>`;

  const pages = {
    home() {
      const featured = S.gallery.slice(0, 6);
      return `
        <section class="hero">
          ${art(S.heroImage, S.artistName, "hero-img")}
          <div class="hero-overlay">
            <h1>${esc(S.artistName)}</h1>
            <p class="tagline">${esc(S.tagline)}</p>
          </div>
        </section>
        <section class="quote reveal">
          <blockquote>“${esc(S.heroQuote)}”</blockquote>
          <cite>${esc(S.heroQuoteAuthor)}</cite>
        </section>
        <section class="featured reveal">
          <h2>Selected Works</h2>
          <div class="grid">${featured.map(cardHTML).join("")}</div>
          <a class="btn" href="gallery.html">View full gallery</a>
        </section>
        <section class="follow reveal">
          <h2>Follow the studio</h2>
          <p>New works, studio process and exhibitions are shared first on social media.</p>
          <div class="follow-links">
            <a class="btn" href="${esc(S.social.instagram)}" target="_blank" rel="noopener">Instagram · @luthombabala_art</a>
            <a class="btn" href="${esc(S.social.facebook)}" target="_blank" rel="noopener">Facebook</a>
          </div>
        </section>`;
    },

    biography() {
      return title("Biography") + `
        <section class="bio reveal">
          <div class="bio-img">${art(S.biography.portrait, "Artist portrait")}</div>
          <div class="bio-text">${S.biography.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
        </section>`;
    },

    critics() {
      return title("Critics", "Texts and reviews") + `<section class="critics">` +
        S.critics.map((c) => `
          <article class="critic reveal">
            <blockquote>${esc(c.text)}</blockquote>
            <p class="critic-author">${esc(c.author)}</p>
            <p class="critic-source">${esc(c.source)}</p>
          </article>`).join("") + `</section>`;
    },

    exhibitions() {
      const years = [...new Set(S.exhibitions.map((e) => e.year))];
      return title("Exhibitions") + `<section class="list">` +
        years.map((y) => `
          <div class="year-block reveal">
            <h3>${esc(y)}</h3>
            ${S.exhibitions.filter((e) => e.year === y).map((e) => `
              <div class="row">
                <span class="badge">${esc(e.type)}</span>
                <div><strong>${esc(e.title)}</strong><br><em>${esc(e.venue)}</em>, ${esc(e.city)}</div>
              </div>`).join("")}
          </div>`).join("") + `</section>`;
    },

    gallery() {
      const cats = ["All", ...new Set(S.gallery.map((g) => g.category))];
      return title("Gallery") + `
        <div class="filters">${cats.map((c, i) => `<button class="${i === 0 ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
        <section class="grid gallery-grid">${S.gallery.map(cardHTML).join("")}</section>`;
    },

    press() {
      return title("Press") + `<section class="list">` +
        S.press.map((p) => `
          <a class="row press-row reveal" href="${esc(p.url)}" target="_blank" rel="noopener">
            <span class="badge">${esc(p.date)}</span>
            <div><strong>${esc(p.title)}</strong><br><em>${esc(p.outlet)}</em></div>
            <span class="arrow">→</span>
          </a>`).join("") + `</section>`;
    },

    news() {
      return title("News") + `<section class="news">` +
        S.news.map((n) => `
          <article class="news-item reveal">
            ${art(n.image, n.title, "news-img")}
            <div>
              <p class="date">${esc(n.date)}</p>
              <h3>${esc(n.title)}</h3>
              <p>${esc(n.text)}</p>
            </div>
          </article>`).join("") + `</section>`;
    },

    contacts() {
      const c = S.contact;
      return title("Contacts") + `
        <section class="contact reveal">
          <p class="lead">${esc(c.note)}</p>
          <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
          ${c.phone ? `<p>${esc(c.phone)}</p>` : ""}
          <p>${esc(c.studio)}</p>
          <form class="contact-form" onsubmit="event.preventDefault();window.location='mailto:${esc(c.email)}?subject='+encodeURIComponent(this.subject.value)+'&body='+encodeURIComponent(this.message.value+'\\n\\n— '+this.name.value);">
            <input name="name" placeholder="Name" required>
            <input name="subject" placeholder="Subject" required>
            <textarea name="message" rows="6" placeholder="Message" required></textarea>
            <button class="btn" type="submit">Send</button>
          </form>
          <div class="social big">${socials}</div>
        </section>`;
    },
  };

  function cardHTML(g) {
    const i = S.gallery.indexOf(g);
    return `
      <figure class="card reveal" data-cat="${esc(g.category)}" data-index="${i}">
        <div class="frame">${art(g.image, g.title)}</div>
        <figcaption><strong>${esc(g.title)}</strong>, ${esc(g.year)}<br><span>${esc(g.medium)} · ${esc(g.size)}</span></figcaption>
      </figure>`;
  }

  main.innerHTML = (pages[page] || pages.home)();

  /* ---------- gallery filter ---------- */
  document.querySelectorAll(".filters button").forEach((b) =>
    b.addEventListener("click", () => {
      document.querySelectorAll(".filters button").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      document.querySelectorAll(".gallery-grid .card").forEach((card) => {
        card.style.display = b.dataset.cat === "All" || card.dataset.cat === b.dataset.cat ? "" : "none";
      });
    })
  );

  /* ---------- lightbox ---------- */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = `<button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous">‹</button><div class="lb-body"></div><button class="lb-next" aria-label="Next">›</button>`;
  document.body.appendChild(lb);
  let cur = 0;
  const show = (i) => {
    cur = (i + S.gallery.length) % S.gallery.length;
    const g = S.gallery[cur];
    lb.querySelector(".lb-body").innerHTML = `${art(g.image, g.title, "lb-img")}<p><strong>${esc(g.title)}</strong>, ${esc(g.year)} — ${esc(g.medium)}, ${esc(g.size)}</p>`;
    lb.classList.add("open");
  };
  document.querySelectorAll(".card").forEach((c) => c.addEventListener("click", () => show(+c.dataset.index)));
  lb.querySelector(".lb-close").onclick = () => lb.classList.remove("open");
  lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
  lb.querySelector(".lb-next").onclick = () => show(cur + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("open"); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lb.classList.remove("open");
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });

  /* ---------- scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("visible")), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
