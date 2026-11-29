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

  /* ---------- stats ---------- */
  const certCount = $('[data-count="26"]'); if (certCount) certCount.dataset.count = CERTS.length;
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

  /* ---------- projects ---------- */
  $('#projects').innerHTML = PROJECTS.map(p => `
    <article class="proj reveal tilt ${p.feature ? 'feature' : ''}" data-tilt="5">
      <span class="kind">${esc(p.kind)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      <div class="stack">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
    </article>`).join('');

  /* ---------- certificates ---------- */
  const stars = CERTS.filter(c => c.star);
  $('#highlights').innerHTML = stars.map(c => `
    <article class="hl reveal tilt" data-tilt="7" data-i="${CERTS.indexOf(c)}">
      <img src="${THUMB(c.thumb)}" alt="${esc(c.title)}" loading="lazy">
      <div class="hl-cap"><span class="medal">${esc(c.badge || '★')}</span><h3>${esc(c.title)}</h3><p>${esc(c.org)} · ${esc(c.date)}</p></div>
    </article>`).join('');

  const cats = ['All', ...new Set(CERTS.map(c => c.cat))];
  $('#filters').innerHTML = cats.map((c, i) =>
    `<button class="${i ? '' : 'on'}" data-cat="${esc(c)}">${esc(c)}<i>${c === 'All' ? CERTS.length : CERTS.filter(x => x.cat === c).length}</i></button>`).join('');
  $('#certGrid').innerHTML = CERTS.map((c, i) => `
    <article class="cert reveal" data-cat="${esc(c.cat)}" data-i="${i}">
      <div class="th"><img src="${THUMB(c.thumb)}" alt="${esc(c.title)}" loading="lazy"></div>
      <div class="meta"><em>${esc(c.cat)} · ${esc(c.date)}</em><b>${esc(c.title)}</b><span>${esc(c.org)}</span></div>
    </article>`).join('');
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
    $$('.cert').forEach(el => el.classList.toggle('hide', b.dataset.cat !== 'All' && el.dataset.cat !== b.dataset.cat));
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
  }
  function open(list, i) { set = list; show(i); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); }
  function close() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); }
  const certSet = () => {
    const vis = $$('.cert:not(.hide)').map(el => +el.dataset.i);
    return vis.map(i => ({ i, img: THUMB(CERTS[i].thumb), title: CERTS[i].title, meta: `${CERTS[i].org} · ${CERTS[i].date}`, href: CERT(CERTS[i].file) }));
  };
  document.addEventListener('click', e => {
    const c = e.target.closest('.cert, .hl');
    if (c) {
      const i = +c.dataset.i;
      let list = certSet(); let k = list.findIndex(x => x.i === i);
      if (k < 0) { list = CERTS.map((x, j) => ({ i: j, img: THUMB(x.thumb), title: x.title, meta: `${x.org} · ${x.date}`, href: CERT(x.file) })); k = i; }
      return open(list, k);
    }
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
