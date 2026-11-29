{
  /* ---------- Idioma ---------- */
  let lang = "en";
  try { const saved = localStorage.getItem("lang"); if (saved === "es" || saved === "en") lang = saved; } catch {}
  const t = key => (I18N[lang] && I18N[lang][key]) ?? I18N.en[key] ?? key;
  const L = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.en ?? "") : (v ?? "");

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const ph = txt => `<div class="ph">${esc(txt)}</div>`;
  const img = (src, alt, fallback) => src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : ph(fallback);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Aparecer al hacer scroll ---------- */
  const revealObs = "IntersectionObserver" in window && !reduce
    ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); } }), { threshold: .12 })
    : null;
  function observeReveals() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el, n) => {
      if (!revealObs) { el.classList.add("in"); return; }
      el.style.transitionDelay = `${(n % 3) * 70}ms`;
      revealObs.observe(el);
    });
  }

  /* ---------- Menú hamburguesa en celular ---------- */
  document.querySelectorAll(".nav").forEach(nav => {
    const links = nav.querySelector(".nav-links");
    if (!links) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "menu-btn";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Menu");
    btn.innerHTML = '<svg class="bars" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    links.before(btn);
    const close = () => { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
    btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", String(o)); });
    links.addEventListener("click", e => { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    addEventListener("resize", () => { if (innerWidth > 760) close(); });
  });

  /* ---------- Textos fijos ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-site]").forEach(el => { el.textContent = L(SITE[el.dataset.site]); });
    document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
    document.querySelectorAll("[data-mailto]").forEach(el => { el.href = "mailto:" + SITE.correo; });
    document.querySelectorAll("[data-cv]").forEach(el => { const cv = L(SITE.cv); if (cv) { el.href = cv; el.setAttribute("download", ""); } });
    document.querySelectorAll("[data-title]").forEach(el => { document.title = `${t(el.dataset.title)} — ${SITE.nombre}`; });
    document.querySelectorAll(".lang-btn").forEach(b => {
      b.setAttribute("aria-label", lang === "en" ? "Cambiar a español" : "Switch to English");
      b.querySelectorAll("[data-l]").forEach(s => s.classList.toggle("on", s.dataset.l === lang));
    });
  }

  const redes = document.getElementById("redes");
  if (redes) redes.innerHTML = SITE.redes.map(r => `<a class="btn btn-outline" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nombre)}</a>`).join("");

  const social = document.getElementById("social-list");
  if (social) social.innerHTML = SITE.redes.map(r => `<a class="social" href="${esc(r.url)}" target="_blank" rel="noopener"><span>${esc(r.nombre)}</span>${ARROW}</a>`).join("");

  /* ---------- Copiar correo ---------- */
  const copy = document.getElementById("copy");
  if (copy) copy.addEventListener("click", async () => {
    const label = copy.querySelector("span");
    try { await navigator.clipboard.writeText(SITE.correo); label.textContent = t("contact.copied"); }
    catch { label.textContent = t("contact.copyFail"); }
    setTimeout(() => { label.textContent = t("contact.copy"); }, 1800);
  });

  /* ---------- Menú: transparente sobre el video, sólido al bajar ---------- */
  const nav = document.getElementById("nav");
  const heroEl = document.getElementById("hero");
  if (nav && heroEl) {
    const onScroll = () => {
      nav.classList.toggle("solid", scrollY > heroEl.offsetHeight - nav.offsetHeight - 8);
      if (!reduce) heroEl.style.setProperty("--p", Math.min(1, Math.max(0, scrollY / (heroEl.offsetHeight * .7))).toFixed(3));
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Video de fondo del inicio ---------- */
  if (heroEl && SITE.heroVideo && !reduce) {
    const v = document.createElement("video");
    Object.assign(v, { src: SITE.heroVideo, autoplay: true, muted: true, loop: true, playsInline: true });
    v.setAttribute("aria-hidden", "true");
    heroEl.querySelector(".hero-bg").after(v);
  }

  /* ---------- Tarjetas de proyecto (inicio) ---------- */
  const grid = document.getElementById("grid");
  let touchObs = null;
  function renderGrid() {
    if (!grid) return;
    const cnt = document.getElementById("count");
    if (cnt) cnt.textContent = `${String(PROJECTS.length).padStart(2, "0")} ${lang === "es" ? "proyectos" : "projects"}`;
    grid.innerHTML = PROJECTS.map(p => `
      <a class="card proj reveal" id="p-${esc(p.id)}" href="proyecto.html#${esc(p.id)}" data-id="${esc(p.id)}">
        <div class="media">${img(p.portada, L(p.titulo), t("proj.cover"))}</div>
        <div class="preview" aria-hidden="true" ${p.preview ? `data-src="${esc(p.preview)}"` : ""}>
          ${p.preview ? "" : `<div class="preview-empty">${PLAY}${esc(t("proj.clip"))}</div>`}
        </div>
        <div class="proj-hover" aria-hidden="true">
          <span class="live"><i></i>Preview</span>
          <h3>${esc(L(p.titulo))}</h3>
          <span class="go">${esc(t("proj.cta"))} ${ARROW}</span>
          <span class="bar"><span></span></span>
        </div>
        <div class="proj-body">
          <div style="display:flex;flex-wrap:wrap;gap:6px"><span class="badge">${esc(L(p.genero))}</span><span class="badge badge-outline">${esc(L(p.anio))}</span></div>
          <h3>${esc(L(p.titulo))}</h3>
          <span class="proj-cta">${esc(t("proj.cta"))} ${ARROW}</span>
        </div>
      </a>`).join("");

    const cards = grid.querySelectorAll(".proj");
    cards.forEach(card => {
      card.classList.add("in");
      const pv = card.querySelector(".preview");
      let video = null;
      const start = () => {
        card.classList.add("is-hover");
        if (!pv.dataset.src || reduce) return;
        if (!video) {
          video = document.createElement("video");
          Object.assign(video, { src: pv.dataset.src, muted: true, loop: true, playsInline: true, preload: "auto" });
          pv.prepend(video);
        }
        video.currentTime = 0;
        video.play().then(() => card.classList.add("is-playing")).catch(() => {});
      };
      const stop = () => { card.classList.remove("is-hover", "is-playing"); if (video) video.pause(); };
      card.addEventListener("mouseenter", start);
      card.addEventListener("mouseleave", stop);
      card.addEventListener("focus", start);
      card.addEventListener("blur", stop);
      card.addEventListener("click", () => { try { sessionStorage.setItem("lastProject", card.dataset.id); } catch {} });
    });
    // En celular: se reproduce la tarjeta que está a la mitad de la pantalla
    if (matchMedia("(hover: none)").matches && "IntersectionObserver" in window) {
      if (touchObs) touchObs.disconnect();
      touchObs = new IntersectionObserver(entries => entries.forEach(e => {
        e.target.dispatchEvent(new Event(e.isIntersecting ? "mouseenter" : "mouseleave"));
      }), { rootMargin: "-40% 0px -40% 0px" });
      cards.forEach(c => touchObs.observe(c));
    }
  }
  // primera carga: animar las tarjetas al aparecer
  function firstGrid() {
    renderGrid();
    if (!grid) return;
    const target = location.hash.startsWith("#p-") ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    grid.querySelectorAll(".proj").forEach(c => { if (!target) c.classList.remove("in"); });
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ block: "center", behavior: "instant" });
        target.classList.add("flash");
        setTimeout(() => target.classList.remove("flash"), 1700);
      });
    }
  }

  /* ---------- Página de proyecto ---------- */
  const pRoot = document.getElementById("proyecto");
  function renderProject(scroll) {
    if (!pRoot) return;
    const id = decodeURIComponent(location.hash.slice(1));
    const i = Math.max(0, PROJECTS.findIndex(p => p.id === id));
    const p = PROJECTS[i];
    const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(i + 1) % PROJECTS.length];
    document.title = `${L(p.titulo)} — ${SITE.nombre}`;

    /* Medios: primero el video de gameplay, luego las capturas (como Steam) */
    const media = [{ type: "video", src: p.gameplay || "" }, ...(p.galeria || []).map(src => ({ type: "img", src }))];
    const stageHtml = (m, n) => {
      if (m.type === "video") {
        if (!m.src) return `<div class="play-ph"><span>${PLAY}</span>${esc(t("p.video"))}</div>`;
        const yt = m.src.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/);
        return yt
          ? `<iframe src="https://www.youtube.com/embed/${esc(yt[1])}" title="${esc(t("p.gameplayOf"))} ${esc(L(p.titulo))}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`
          : `<video src="${esc(m.src)}" controls playsinline preload="metadata"></video>`;
      }
      return m.src ? `<img src="${esc(m.src)}" alt="${esc(t("p.shot"))} ${n}">` : `<div class="play-ph">${esc(t("p.shot"))} ${n}</div>`;
    };
    const thumbHtml = (m, n) => m.type === "video"
      ? `<span class="th-video">${PLAY}</span>`
      : (m.src ? `<img src="${esc(m.src)}" alt="" loading="lazy">` : `<span class="th-ph">${n}</span>`);

    const link = (url, cls, txt, icon = "") => url
      ? `<a class="btn ${cls}" href="${esc(url)}" target="_blank" rel="noopener">${icon}${esc(txt)}</a>`
      : `<span class="btn ${cls}" aria-disabled="true" style="opacity:.55;cursor:default" title="${esc(t("p.addLink"))}">${icon}${esc(txt)}</span>`;

    const details = [
      [t("p.genre"), L(p.genero)],
      [t("p.year"), L(p.anio)],
      p.motor ? [t("p.engine"), L(p.motor)] : null,
      p.plataforma ? [t("p.platform"), L(p.plataforma)] : null,
      ...(p.ficha || []).map(([k, v]) => [L(k), L(v)])
    ].filter(Boolean);

    const others = PROJECTS.filter(o => o.id !== p.id);

    pRoot.innerHTML = `
      <a class="btn btn-outline back-link" href="index.html#p-${esc(p.id)}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>
        ${esc(t("nav.back"))}
      </a>
      <h1 class="p-title rise" style="margin-top:24px">${esc(L(p.titulo))}</h1>

      <!-- Fila 1: video + capturas | ficha del juego -->
      <div class="store rise d1">
        <div class="card store-media">
          <div class="frame" id="stage">${stageHtml(media[0], 0)}</div>
          <div class="thumbs" role="tablist" aria-label="${esc(t("p.gallery"))}">
            ${media.map((m, n) => `<button type="button" class="thumb-btn${n === 0 ? " on" : ""}" role="tab" aria-selected="${n === 0}" data-n="${n}" aria-label="${m.type === "video" ? esc(t("p.video")) : `${esc(t("p.shot"))} ${n}`}">${thumbHtml(m, n)}</button>`).join("")}
          </div>
        </div>

        <aside class="card store-side">
          <div class="capsule">${img(p.portada, L(p.titulo), t("proj.cover"))}</div>
          <p class="side-pitch">${esc(L(p.pitch) || L(p.resumen))}</p>
          <dl class="details">
            ${details.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}
          </dl>
          <div class="side-btns">
            ${link(p.jugar, "btn-fill", t("p.play"), '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" aria-hidden="true"><path d="M7 4l13 8-13 8V4z"/></svg>')}
            ${link(p.codigo, "btn-outline", t("p.code"))}
          </div>
        </aside>
      </div>

      <!-- Fila 2: cómo funciona + lo que hice | controles + más proyectos -->
      <div class="store store-low">
        <div class="store-main">
          ${p.mecanicas ? `
          <section class="card reveal" style="padding:24px">
            <p class="label">${esc(t("p.how"))}</p>
            <h2 class="h-section" style="margin-top:8px;font-size:26px">${esc(L(p.loop))}</h2>
            <div class="mech-list">
              ${p.mecanicas.map((m, n) => `<div class="mech">${img(m.gif, L(m.titulo), t("p.gif"))}<div><span class="num">0${n + 1}</span><h3>${esc(L(m.titulo))}</h3><p>${esc(L(m.texto))}</p></div></div>`).join("")}
            </div>
          </section>` : `
          <section class="card" style="padding:24px"><p class="label">${esc(t("p.how"))}</p><p class="muted" style="margin:12px 0 0">${esc(t("p.missing"))}</p></section>`}
          ${p.hice ? `<section class="card reveal" style="padding:24px"><p class="label" style="margin-bottom:14px">${esc(t("p.did"))}</p><ul class="bullets">${p.hice.map(h => `<li>${esc(L(h))}</li>`).join("")}</ul></section>` : ""}
        </div>

        <aside class="store-aside">
          ${p.controles ? `<div class="card reveal" style="padding:20px 22px"><p class="label" style="margin-bottom:6px">${esc(t("p.controls"))}</p>${p.controles.map(([a, ks]) => `<div class="ctrl"><span>${esc(L(a))}</span><span class="keys">${ks.map(k => `<span class="key">${esc(L(k))}</span>`).join("")}</span></div>`).join("")}</div>` : ""}
          <div class="card reveal" style="padding:20px 22px">
            <p class="label" style="margin-bottom:10px">${esc(t("p.more"))}</p>
            <div class="more-list">
              ${others.map(o => `<a class="more" href="proyecto.html#${esc(o.id)}"><span class="more-th">${img(o.portada, L(o.titulo), "")}</span><span><b>${esc(L(o.titulo))}</b><small>${esc(L(o.genero))} · ${esc(L(o.anio))}</small></span></a>`).join("")}
            </div>
          </div>
        </aside>
      </div>`;

    /* Cambiar el medio principal al dar clic en una miniatura */
    const stage = pRoot.querySelector("#stage");
    pRoot.querySelectorAll(".thumb-btn").forEach(btn => btn.addEventListener("click", () => {
      const n = +btn.dataset.n;
      stage.innerHTML = stageHtml(media[n], n);
      pRoot.querySelectorAll(".thumb-btn").forEach(b => { b.classList.toggle("on", b === btn); b.setAttribute("aria-selected", b === btn); });
    }));

    document.querySelectorAll(".back-link").forEach(a => { a.href = `index.html#p-${encodeURIComponent(p.id)}`; });
    pRoot.dataset.prev = prev.id; pRoot.dataset.next = next.id;
    if (scroll) scrollTo({ top: 0 });
    if (!scroll) pRoot.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
    observeReveals();
  }
  if (pRoot) {
    addEventListener("hashchange", () => renderProject(true));
    // Regresar: si vienes del inicio, vuelve exactamente a donde estabas
    const goBack = e => {
      let fromHome = false;
      try { const r = new URL(document.referrer); fromHome = r.origin === location.origin && /(index\.html)?$/.test(r.pathname) && !r.pathname.endsWith("proyecto.html") && !r.pathname.endsWith("sobre-mi.html"); } catch {}
      if (fromHome && history.length > 1) { if (e) e.preventDefault(); history.go(-(history.length > 1 ? hashSteps + 1 : 1)); return true; }
      return false;
    };
    let hashSteps = 0;
    addEventListener("hashchange", () => { hashSteps++; });
    document.addEventListener("click", e => { const a = e.target.closest(".back-link"); if (a) goBack(e); });
    document.addEventListener("keydown", e => {
      if (e.target.closest("input, textarea, [contenteditable]") || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") { if (!goBack(null)) location.href = document.querySelector(".back-link").href; }
      if (e.key === "ArrowLeft") location.hash = pRoot.dataset.prev;
      if (e.key === "ArrowRight") location.hash = pRoot.dataset.next;
    });
  }

  /* ---------- Botón de idioma ---------- */
  document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", () => {
    lang = lang === "en" ? "es" : "en";
    try { localStorage.setItem("lang", lang); } catch {}
    applyStatic();
    renderGrid();
    renderProject(false);
  }));

  /* ---------- Arranque ---------- */
  applyStatic();
  firstGrid();
  renderProject(true);
  observeReveals();
}
