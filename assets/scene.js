/* 3D "AOI rice tray" scene — plain canvas, no libraries.
   A tilted tray of rice grains rotates in 3D; an inspection beam sweeps across
   and grains it touches get a segmentation outline + class label, like YOLO-seg. */
(function () {
  const cv = document.getElementById('scene');
  const ctx = cv.getContext('2d');
  let W, H, DPR;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const R = 260;                     // tray radius (world units)
  const N = innerWidth < 760 ? 170 : 300;
  const CLASSES = [
    // line = outline colour on dark theme, lineL = on light theme
    { name: 'rice',    p: .86, fill: [244, 236, 214], line: [127, 208, 138], lineL: [34, 139, 72] },
    { name: 'chalky',  p: .05, fill: [255, 255, 255], line: [111, 211, 224], lineL: [18, 132, 156] },
    { name: 'heat',    p: .05, fill: [214, 160, 92],  line: [241, 196, 110], lineL: [178, 118, 12] },
    { name: 'damaged', p: .04, fill: [196, 150, 110], line: [224, 121, 79],  lineL: [196, 74, 34] }
  ];
  function pickClass() {
    let r = Math.random(), a = 0;
    for (const c of CLASSES) { a += c.p; if (r < a) return c; }
    return CLASSES[0];
  }

  // grains: poisson-ish rejection sampling inside a disk
  const grains = [];
  let tries = 0;
  while (grains.length < N && tries < 20000) {
    tries++;
    const r = Math.sqrt(Math.random()) * (R - 14), a = Math.random() * Math.PI * 2;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (grains.some(g => (g.x - x) ** 2 + (g.z - z) ** 2 < 15 * 15)) continue;
    const broken = Math.random() < .08;
    grains.push({
      x, z, y: (Math.random() - .5) * 3,
      th: Math.random() * Math.PI,
      L: broken ? 4 + Math.random() * 3 : 8 + Math.random() * 2.2,
      Wd: 3.4 + Math.random() * .8,
      cls: pickClass(), hit: -1e9, conf: (0.9 + Math.random() * .095).toFixed(2), spot: Math.random()
    });
  }

  // dust particles (3D)
  const dust = Array.from({ length: 90 }, () => ({
    x: (Math.random() - .5) * 900, y: -Math.random() * 380 + 60, z: (Math.random() - .5) * 900, s: Math.random() * 1.6 + .3, v: Math.random() * .25 + .05
  }));

  let rotY = 0.4, tilt = 0.95, targetTilt = 0.95;
  let mx = 0, my = 0, smx = 0, smy = 0, scrollP = 0;
  addEventListener('mousemove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  addEventListener('scroll', () => { scrollP = Math.min(1, scrollY / innerHeight); }, { passive: true });

  function resize() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR;
    cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
  }
  addEventListener('resize', resize); resize();

  let CX, CY, S, cosY, sinY, cosX, sinX;
  const D = 900;
  function proj(x, y, z) {
    // rotate around Y
    const x1 = x * cosY - z * sinY, z1 = x * sinY + z * cosY;
    // tilt around X
    const y2 = y * cosX - z1 * sinX, z2 = y * sinX + z1 * cosX;
    const k = D / (D + z2);
    return [CX + x1 * k * S, CY + y2 * k * S, z2, k];
  }

  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  let t0 = performance.now();

  function frame(now) {
    const t = (now - t0) / 1000;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const light = document.documentElement.dataset.theme !== 'dark';
    const GOLD = light ? '150,108,24' : '216,183,106';
    const lineOf = c => light ? c.lineL : c.line;

    smx += (mx - smx) * .05; smy += (my - smy) * .05;
    const mobile = innerWidth < 1000;
    // position: right side of hero, drifting to centre and fading as you scroll
    CX = W * (mobile ? .5 : (.70 - .2 * scrollP)) + smx * 40 * DPR;
    CY = H * (mobile ? .62 : (.56 - .06 * scrollP)) + smy * 30 * DPR;
    S = Math.min(W, H * 1.35) / 820 * (mobile ? .95 : 1.05);
    targetTilt = 0.98 - smy * .35 - scrollP * .25;
    tilt += (targetTilt - tilt) * .05;
    if (!reduce) rotY += 0.0016 + smx * 0.004;
    cosY = Math.cos(rotY); sinY = Math.sin(rotY); cosX = Math.cos(tilt); sinX = Math.sin(tilt);
    cv.style.opacity = mobile ? (.38 - scrollP * .2).toFixed(3) : (1 - scrollP * .8).toFixed(3);

    // --- tray rings
    for (let ring = 0; ring < 3; ring++) {
      const rr = R + 18 + ring * 26;
      ctx.beginPath();
      for (let i = 0; i <= 96; i++) {
        const a = i / 96 * Math.PI * 2, p = proj(Math.cos(a) * rr, 4, Math.sin(a) * rr);
        i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      }
      ctx.strokeStyle = ring === 0 ? `rgba(${GOLD},${light ? .5 : .35})` : `rgba(${GOLD},${(light ? .2 : .12) - ring * .035})`;
      ctx.lineWidth = (ring === 0 ? 1.5 : 1) * DPR;
      ctx.setLineDash(ring === 2 ? [4 * DPR, 8 * DPR] : []);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // tick marks around the tray (like a measurement dial)
    for (let i = 0; i < 72; i++) {
      const a = i / 72 * Math.PI * 2 + rotY * 0;
      const a1 = proj(Math.cos(a) * (R + 44), 4, Math.sin(a) * (R + 44));
      const a2 = proj(Math.cos(a) * (R + (i % 6 ? 50 : 58)), 4, Math.sin(a) * (R + (i % 6 ? 50 : 58)));
      ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]);
      ctx.strokeStyle = `rgba(${GOLD},${light ? .32 : .22})`; ctx.lineWidth = DPR; ctx.stroke();
    }

    // --- scan beam position (world x), sweeps back and forth
    const sweep = reduce ? 0 : Math.sin(t * .55);
    const xs = sweep * (R + 10);
    const band = 16;

    // --- grains (depth sorted)
    const list = grains.map(g => {
      const ux = Math.cos(g.th), uz = Math.sin(g.th);
      const c = proj(g.x, g.y, g.z);
      const a = proj(g.x + ux * g.L, g.y, g.z + uz * g.L);
      const b = proj(g.x - ux * g.L, g.y, g.z - uz * g.L);
      if (Math.abs(g.x - xs) < band) g.hit = t;
      return { g, c, a, b };
    }).sort((p, q) => q.c[2] - p.c[2]);

    const labels = [];
    for (const { g, c, a, b } of list) {
      const len = Math.hypot(a[0] - b[0], a[1] - b[1]) / 2;
      const ang = Math.atan2(a[1] - b[1], a[0] - b[0]);
      const wid = g.Wd * c[3] * S * (0.55 + 0.45 * Math.abs(Math.sin(tilt)));
      const rx = Math.max(len, wid * 1.02), ry = wid;
      const depthA = Math.max(.25, Math.min(1, 1.1 - (c[2] + R) / (2.4 * R)));
      const age = t - g.hit, lit = age < 2.6 ? 1 - age / 2.6 : 0;

      // shadow
      ctx.beginPath(); ctx.ellipse(c[0] + 2 * DPR, c[1] + 3 * DPR, rx, ry, ang, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${light ? '70,55,25' : '0,0,0'},${(light ? .16 : .35) * depthA})`; ctx.fill();

      // body
      ctx.beginPath(); ctx.ellipse(c[0], c[1], rx, ry, ang, 0, Math.PI * 2);
      const grd = ctx.createLinearGradient(c[0] - rx, c[1] - ry, c[0] + rx, c[1] + ry);
      const f = g.cls.fill;
      grd.addColorStop(0, rgba(f, .95 * depthA));
      grd.addColorStop(1, rgba([f[0] * .72, f[1] * .72, f[2] * .7].map(Math.round), .9 * depthA));
      ctx.fillStyle = grd; ctx.fill();
      if (light) { ctx.strokeStyle = `rgba(120,95,50,${.42 * depthA})`; ctx.lineWidth = .8 * DPR; ctx.stroke(); }

      // damaged spot
      if (g.cls.name === 'damaged') {
        ctx.beginPath(); ctx.ellipse(c[0] + Math.cos(ang) * rx * .35, c[1] + Math.sin(ang) * rx * .35, ry * .55, ry * .4, ang, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(70,45,30,${.85 * depthA})`; ctx.fill();
      }
      // chalky core
      if (g.cls.name === 'chalky') {
        ctx.beginPath(); ctx.ellipse(c[0], c[1], rx * .5, ry * .55, ang, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${.9 * depthA})`; ctx.fill();
      }

      // detection outline (segmentation mask)
      if (lit > 0) {
        ctx.beginPath(); ctx.ellipse(c[0], c[1], rx + 2.2 * DPR, ry + 2.2 * DPR, ang, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(lineOf(g.cls), lit); ctx.lineWidth = 1.6 * DPR; ctx.stroke();
        ctx.fillStyle = rgba(lineOf(g.cls), .18 * lit); ctx.fill();
        if (lit > .55 && (g.cls.name !== 'rice' || g.spot < .05)) labels.push({ g, c, rx, ry, lit });
      }
    }

    // --- scan beam (vertical light sheet)
    if (!reduce) {
      const zr = Math.sqrt(Math.max(0, (R + 30) ** 2 - xs * xs));
      const p1 = proj(xs, 6, -zr), p2 = proj(xs, 6, zr);
      const q1 = proj(xs, -120, -zr), q2 = proj(xs, -120, zr);
      ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(q2[0], q2[1]); ctx.lineTo(q1[0], q1[1]); ctx.closePath();
      const gg = ctx.createLinearGradient((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, (q1[0] + q2[0]) / 2, (q1[1] + q2[1]) / 2);
      const BEAM = light ? '34,139,72' : '127,208,138';
      gg.addColorStop(0, `rgba(${BEAM},${light ? .16 : .20})`); gg.addColorStop(1, `rgba(${BEAM},0)`);
      ctx.fillStyle = gg; ctx.fill();
      ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]);
      ctx.strokeStyle = light ? 'rgba(34,139,72,.85)' : 'rgba(160,240,170,.9)'; ctx.lineWidth = 1.6 * DPR;
      ctx.shadowColor = `rgba(${BEAM},.9)`; ctx.shadowBlur = 16 * DPR; ctx.stroke(); ctx.shadowBlur = 0;
    }

    // --- labels (YOLO-style tags) — cap the count to stay readable
    ctx.font = `${10.5 * DPR}px "JetBrains Mono", monospace`;
    labels.slice(0, (scrollP > .45 || mobile) ? 0 : 6).forEach(({ g, c, rx, lit }) => {
      const txt = `${g.cls.name} ${g.conf}`;
      const w = ctx.measureText(txt).width + 10 * DPR, h = 16 * DPR;
      const x = c[0] - w / 2, y = c[1] - rx - h - 6 * DPR;
      ctx.globalAlpha = Math.min(1, lit * 1.4);
      ctx.fillStyle = rgba(lineOf(g.cls), .95); ctx.fillRect(x, y, w, h);
      ctx.fillStyle = light ? '#ffffff' : '#071009'; ctx.fillText(txt, x + 5 * DPR, y + 11.5 * DPR);
      ctx.beginPath(); ctx.moveTo(c[0], y + h); ctx.lineTo(c[0], c[1] - rx * .6);
      ctx.strokeStyle = rgba(lineOf(g.cls), .8); ctx.lineWidth = DPR; ctx.stroke();
      ctx.globalAlpha = 1;
    });

    // --- dust
    for (const d of dust) {
      if (!reduce) { d.y -= d.v; if (d.y < -380) d.y = 60; }
      const p = proj(d.x, d.y, d.z);
      if (p[3] <= 0) continue;
      ctx.beginPath(); ctx.arc(p[0], p[1], d.s * p[3] * DPR, 0, Math.PI * 2);
      ctx.fillStyle = light ? `rgba(150,108,24,${.28 * p[3]})` : `rgba(241,220,164,${.35 * p[3]})`; ctx.fill();
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
