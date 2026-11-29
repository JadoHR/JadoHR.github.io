(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CERT = f => 'assets/certs/files/' + encodeURIComponent(f);
  const THUMB = f => 'assets/certs/thumbs/' + encodeURIComponent(f);

  /* ---------- loader ---------- */
  // hide the loader as soon as the page is usable — never wait for every photo
  let ready = false;
  function reveal() {
    if (ready) return; ready = true;
    $('#loader').classList.add('done');
    document.body.classList.add('loaded');
    setTimeout(() => $$('[data-count]').forEach(countUp), 300);
  }
  setTimeout(reveal, 1200);
  addEventListener('load', () => setTimeout(reveal, 400));

  /* ---------- typer ---------- */
  const phrases = [
    'yolo11-seg --task rice_quality --grain-by-grain',
    'optimise(schedule, makespan↓, lateness↓)',
    'cluster(warehouses, k=auto, metric="haversine")',
    'predict(carbon_emissions, supply_chain="e-commerce")',
    'dashboard.publish(power_bi, kpis=30+)'
  ];
  const typer = $('#typer');
  let pi = 0, ci = 0, del = false;
  (function type() {
    const p = phrases[pi];
    typer.textContent = p.slice(0, ci);
    if (!del && ci < p.length) { ci++; return setTimeout(type, 38 + Math.random() * 40); }
    if (!del) { del = true; return setTimeout(type, 1800); }
    if (ci > 0) { ci--; return setTimeout(type, 16); }
    del = false; pi = (pi + 1) % phrases.length; setTimeout(type, 300);
  })();

  /* ---------- theme (light default; the visitor's choice is remembered) ---------- */
  const root = document.documentElement, tbtn = $('#themeToggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  function applyThemeUI() {
    const dark = root.dataset.theme === 'dark';
    const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
    tbtn.setAttribute('aria-label', label); tbtn.title = label;
    if (metaTheme) metaTheme.content = dark ? '#07090a' : '#f5f2ea';
  }
  tbtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('jdh-theme', root.dataset.theme); } catch (e) {}
    applyThemeUI();
  });
  applyThemeUI();

  /* ---------- stats ---------- */
  const certCount = $('#certCount'); if (certCount) certCount.dataset.count = CERTS.length;
  function countUp(el) {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
    const t0 = performance.now(), dur = 1600;
    (function step(n) {
      const k = Math.min(1, (n - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = (end * e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (k === 1 ? suf : '');
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- skill orbit (3D sphere of tags) ---------- */
  const skills = [
    ['YOLO11-seg', 'hot'], ['Python', 'gold'], ['OpenCV', 'hot'], ['Roboflow'], ['SQL'], ['Power BI', 'gold'], ['Tableau'],
    ['scikit-learn'], ['Pandas'], ['NumPy'], ['R'], ['Excel'], ['Forecasting'], ['Scheduling', 'gold'], ['Supply Chain'],
    ['Lean'], ['K-Means'], ['PCA'], ['Regression'], ['ETL'], ['CAPM®', 'gold'], ['Scrum'], ['Kanban'], ['Fusion 360'],
    ['3D Modeling'], ['Jetson', 'hot'], ['Computer Vision', 'hot'], ['Operations Research'], ['GitHub'], ['EDA']
  ];
  const orbit = $('#orbit');
  const tags = skills.map(([n, c], i) => {
    const s = document.createElement('span'); s.textContent = n; if (c) s.className = c; orbit.appendChild(s);
    const phi = Math.acos(-1 + (2 * i + 1) / skills.length), th = Math.sqrt(skills.length * Math.PI) * phi;
    return { el: s, x: Math.cos(th) * Math.sin(phi), y: Math.sin(th) * Math.sin(phi), z: Math.cos(phi) };
  });
  let ax = .3, ay = 0, vx = .0018, vy = .004;
  const ow = $('.orbit-wrap');
  ow.addEventListener('mousemove', e => {
    const r = ow.getBoundingClientRect();
    vy = ((e.clientX - r.left) / r.width - .5) * .02; vx = -((e.clientY - r.top) / r.height - .5) * .02;
  });
  ow.addEventListener('mouseleave', () => { vx = .0018; vy = .004; });
  // phones: show the skills as a flat tag list instead of the 3D sphere
  const flatMQ = matchMedia('(max-width:560px)');
  const setFlat = () => {
    ow.classList.toggle('flat', flatMQ.matches);
    if (flatMQ.matches) tags.forEach(t => { t.el.style.transform = ''; t.el.style.opacity = ''; t.el.style.zIndex = ''; });
  };
  setFlat(); flatMQ.addEventListener('change', setFlat);
  (function spin() {
    if (flatMQ.matches) return requestAnimationFrame(spin);
    ax += vx; ay += vy;
    // keep the widest tags inside the box on narrow phones
    const rad = Math.max(60, Math.min(ow.clientWidth / 2 - (ow.clientWidth < 500 ? 62 : 20), ow.clientHeight * .42));
    const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
    for (const t of tags) {
      const x1 = t.x * cy + t.z * sy, z1 = -t.x * sy + t.z * cy;
      const y2 = t.y * cx - z1 * sx, z2 = t.y * sx + z1 * cx;
      const k = (z2 + 2) / 3;
      t.el.style.transform = `translate(-50%,-50%) translate3d(${x1 * rad}px,${y2 * rad}px,0) scale(${.65 + k * .45})`;
      t.el.style.opacity = (.25 + k * .75).toFixed(2);
      t.el.style.zIndex = Math.round(k * 100);
    }
    requestAnimationFrame(spin);
  })();

  /* ---------- experience ---------- */
  $('#timeline').innerHTML = EXPERIENCE.map(x => `
    <div class="tl-item reveal ${x.live ? 'live' : ''}">
      <span class="dot"></span>
      <article class="tl-card">
        <div class="tl-top"><h3>${esc(x.role)}</h3>
          <span class="tl-when">${x.live ? '<span class="live-tag">ongoing</span>' : ''}${esc(x.when)}</span></div>
        <p class="tl-org">${esc(x.org)} <span class="chip" style="margin-left:8px">${esc(x.tag)}</span></p>
        <ul>${x.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      </article>
    </div>`).join('');

  /* ---------- publications ---------- */
  $('#pubs').innerHTML = PUBLICATIONS.map(p => {
    const ci = CERTS.findIndex(c => c.thumb === p.cert);
    const authors = p.authors.map(a => a === p.me ? `<b>${esc(a)}</b>` : esc(a)).join(', ');
    return `<article class="pub reveal">
      <div class="pub-ic">PDF</div>
      <div>
        <p class="pub-type">${esc(p.type)}</p>
        <h3>${esc(p.title)}</h3>
        <p class="pub-authors">${authors}</p>
        <p class="pub-venue">${esc(p.venue)} · ${esc(p.place)} · ${esc(p.date)}</p>
        <div class="pub-actions">
          ${ci >= 0 ? `<button class="btn btn-ghost sm" data-cert="${ci}">View certificate</button>` : ''}
          ${p.album ? `<a class="btn btn-ghost sm" href="#gallery">Conference photos ↓</a>` : ''}
        </div>
      </div>
    </article>`;
  }).join('');

  /* ---------- projects ---------- */
  $('#projects').innerHTML = PROJECTS.map(p => `
    <article class="proj reveal tilt ${p.feature ? 'feature' : ''}" data-tilt="5">
      <span class="kind">${esc(p.kind)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      <div class="stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
    </article>`).join('');

  /* ---------- awards: featured + certificate folders ---------- */
  const certItem = i => ({ i, img: THUMB(CERTS[i].thumb), title: CERTS[i].title, meta: `${CERTS[i].org} · ${CERTS[i].date}`, href: CERT(CERTS[i].file) });
  const featured = CERTS.map((c, i) => i).filter(i => CERTS[i].featured);
  $('#highlights').innerHTML = featured.map(i => {
    const c = CERTS[i];
    return `<article class="hl reveal tilt" data-tilt="7" data-hl="${i}">
      <img src="${THUMB(c.thumb)}" alt="${esc(c.title)}" loading="lazy">
      <div class="hl-cap"><span class="medal">${esc(c.badge || '★')}</span><h3>${esc(c.title)}</h3><p>${esc(c.org)} · ${esc(c.date)}</p></div>
    </article>`;
  }).join('');

  const inFolder = id => CERTS.map((c, i) => i).filter(i => CERTS[i].folder === id);
  $('#folders').innerHTML = FOLDERS.map(f => {
    const idx = inFolder(f.id);
    return `<button class="folder reveal" data-folder="${esc(f.id)}" aria-expanded="false">
      <div class="folder-peek">${idx.slice(0, 3).map(i => `<img src="${THUMB(CERTS[i].thumb)}" alt="" loading="lazy">`).join('')}</div>
      <div class="folder-top"><span class="folder-ic">${esc(f.icon)}</span><span class="folder-count">${idx.length}</span></div>
      <h3>${esc(f.name)}</h3>
      <p>${esc(f.note)}</p>
      <span class="folder-open">Open folder →</span>
    </button>`;
  }).join('');

  const panel = $('#folderPanel');
  let openFolder = null;
  function showFolder(id) {
    $$('.folder').forEach(b => { const on = b.dataset.folder === id; b.classList.toggle('open', on); b.setAttribute('aria-expanded', on); });
    if (!id) { panel.hidden = true; openFolder = null; return; }
    const f = FOLDERS.find(x => x.id === id), idx = inFolder(id);
    openFolder = id;
    panel.innerHTML = `<div class="fp-head"><h3><span>${esc(f.icon)}</span>${esc(f.name)} <small class="mono" style="color:var(--dim);font-size:13px;font-weight:400">· ${idx.length}</small></h3>
        <button class="fp-close" type="button">Close ✕</button></div>
      <div class="fp-list">${idx.map((i, k) => `<button class="fp-item" type="button" data-fi="${k}">
        <img src="${THUMB(CERTS[i].thumb)}" alt="" loading="lazy">
        <div><em>${esc(CERTS[i].date)}</em><b>${esc(CERTS[i].title)}</b><span>${esc(CERTS[i].org)}</span></div></button>`).join('')}</div>`;
    panel.hidden = false;
    panel.style.animation = 'none'; void panel.offsetWidth; panel.style.animation = '';
    const r = panel.getBoundingClientRect();
    if (r.top > innerHeight * .7 || r.top < 0) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  $('#folders').addEventListener('click', e => {
    const b = e.target.closest('.folder'); if (!b) return;
    showFolder(openFolder === b.dataset.folder ? null : b.dataset.folder);
  });
  panel.addEventListener('click', e => {
    if (e.target.closest('.fp-close')) return showFolder(null);
    const it = e.target.closest('.fp-item'); if (!it) return;
    open(inFolder(openFolder).map(certItem), +it.dataset.fi);
  });

  /* ---------- gallery ---------- */
  const gsrc = (a, p) => `gallery/${encodeURIComponent(a.folder)}/${encodeURIComponent(p)}`;
  const albumSet = ai => GALLERY[ai].photos.map((p, k, all) => ({
    img: gsrc(GALLERY[ai], p), title: GALLERY[ai].title,
    meta: `${GALLERY[ai].where} · ${GALLERY[ai].when} · ${k + 1}/${all.length}`, href: gsrc(GALLERY[ai], p)
  }));
  $('#albums').innerHTML = GALLERY.map((a, ai) => {
    const n = a.photos.length, more = n - 4;
    const shots = a.photos.slice(0, 4).map((p, k) =>
      `<figure class="shot" data-a="${ai}" data-k="${k}"><img src="${gsrc(a, p)}" alt="${esc(a.title)} photo ${k + 1}" loading="lazy">
        ${k === 3 && more > 0 ? `<span class="more mono">+${more}</span>` : ''}</figure>`).join('');
    return `<article class="album reveal">
      ${n ? `<div class="shots n${Math.min(n, 4)}">${shots}</div>` : `<div class="empty"><div class="frame">＋</div><p>photos coming soon</p></div>`}
      <div class="album-info">
        <div class="album-top"><span class="chip">${esc(a.tag || '')}</span><span class="count">${n} photo${n === 1 ? '' : 's'}</span></div>
        <h3>${esc(a.title)}</h3>
        <p class="where mono">${esc(a.where || '')} · ${esc(a.when || '')}</p>
        <p class="note">${esc(a.note)}</p>
        ${a.link ? `<a class="album-link" href="${esc(a.link)}" target="_blank" rel="noopener">Read about the competition ↗</a>` : ''}
      </div>
    </article>`;
  }).join('');

  /* ---------- lightbox ---------- */
  const lb = $('#lightbox'); let set = [], cur = 0;
  function show(i) {
    cur = (i + set.length) % set.length; const it = set[cur];
    $('#lbImg').src = it.img; $('#lbTitle').textContent = it.title; $('#lbMeta').textContent = it.meta;
    $('#lbOpen').href = it.href; $('#lbOpen').style.display = it.href ? '' : 'none';
    const many = set.length > 1;
    $('#lbPrev').style.display = many ? '' : 'none'; $('#lbNext').style.display = many ? '' : 'none';
  }
  function open(list, i) { set = list; show(i); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); }
  function close() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); }
  document.addEventListener('click', e => {
    const h = e.target.closest('.hl');
    if (h) { const list = featured.map(certItem); return open(list, featured.indexOf(+h.dataset.hl)); }
    const pc = e.target.closest('[data-cert]');
    if (pc) return open([certItem(+pc.dataset.cert)], 0);
    const g = e.target.closest('.shot');
    if (g) open(albumSet(+g.dataset.a), +g.dataset.k);
  });
  $('#lbClose').onclick = close; $('#lbPrev').onclick = () => show(cur - 1); $('#lbNext').onclick = () => show(cur + 1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1);
  });

  /* ---------- contact ---------- */
  $('#mail').href = 'mailto:' + LINKS.email; $('#mail').textContent = LINKS.email;
  $('#lnk-wa').href = LINKS.whatsapp;
  $('#lnk-li').href = LINKS.linkedin; $('#lnk-gh').href = LINKS.github; $('#lnk-capm').href = LINKS.capm;
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target; el.classList.add('in'); io.unobserve(el);
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

  /* ---------- 3D tilt ---------- */
  const fine = matchMedia('(pointer:fine)').matches;
  if (fine) $$('.tilt').forEach(el => {
    const m = +el.dataset.tilt || 8;
    el.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1)';
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateX(${(.5 - y) * m}deg) rotateY(${(x - .5) * m}deg) translateZ(0)`;
      el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  /* ---------- cursor glow, nav ---------- */
  const glow = $('#glow');
  if (fine) addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
  const nav = $('#nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), { passive: true });
  $('#menu').onclick = () => nav.classList.toggle('open');
  $$('.nav nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  const secs = $$('main section[id]');
  const no = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('.nav nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => no.observe(s));
})();
