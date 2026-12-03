(function () {
  const S = window.SERIES;
  const N = S.length;
  const $ = (q, el = document) => el.querySelector(q);
  const pad = (n) => String(n).padStart(2, '0');
  const root = document.documentElement;

  const stage = $('#stage');
  const library = $('#library');
  const series = $('#series');
  let active = 0;

  /* ---------- Build discs ---------- */
  const discs = S.map((p, i) => {
    const el = document.createElement('div');
    el.className = 'disc';
    el.dataset.i = i;
    el.innerHTML = `<div class="spin"><div class="idle" style="animation-delay:-${i * 9}s">${discSVG(p)}</div></div><div class="sheen"></div>`;
    stage.appendChild(el);
    return el;
  });

  // Slot positions (fractions of the viewport), scale, rotation, opacity.
  const DESK = {
    '-3': { x: -0.16, y: 0.86, s: 0.74, r: -350, o: 0, ry: 30, rx: 10 },
    '-2': { x: 0.06, y: 0.72, s: 0.8, r: -260, o: 1, ry: 26, rx: 8 },
    '-1': { x: 0.26, y: 0.64, s: 0.88, r: -170, o: 1, ry: 18, rx: 10 },
    '0': { x: 0.5, y: 0.55, s: 1, r: -80, o: 1, ry: -8, rx: 12 },
    '1': { x: 0.82, y: 0.38, s: 1.06, r: 10, o: 1, ry: -26, rx: 6 },
    '2': { x: 1.16, y: 0.16, s: 1.12, r: 100, o: 0, ry: -30, rx: 4 }
  };
  const MOBILE = {
    '-2': { x: -0.45, y: 0.6, s: 0.7, r: -260, o: 0, ry: 26, rx: 8 },
    '-1': { x: -0.06, y: 0.52, s: 0.78, r: -170, o: 1, ry: 20, rx: 8 },
    '0': { x: 0.5, y: 0.42, s: 1, r: -80, o: 1, ry: -6, rx: 10 },
    '1': { x: 1.06, y: 0.3, s: 0.86, r: 10, o: 1, ry: -22, rx: 6 },
    '2': { x: 1.45, y: 0.16, s: 0.9, r: 100, o: 0, ry: -26, rx: 4 }
  };

  function offsetOf(i) {
    let d = (i - active) % N;
    if (d > N / 2) d -= N;
    if (d < -N / 2) d += N;
    return d;
  }

  let movingUntil = 0;
  function layout() {
    movingUntil = Date.now() + 1100;
    const vw = innerWidth, vh = innerHeight;
    const mobile = vw < 860;
    const slots = mobile ? MOBILE : DESK;
    const keys = Object.keys(slots).map(Number);
    const min = Math.min(...keys), max = Math.max(...keys);
    const size = mobile ? Math.min(vw * 0.7, vh * 0.42) : Math.min(vw * 0.32, vh * 0.56);
    stage.style.setProperty('--S', size + 'px');
    discs.forEach((el, i) => {
      const off = offsetOf(i);
      const sl = slots[Math.max(min, Math.min(max, off))];
      const x = sl.x * vw - size / 2, y = sl.y * vh - size / 2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${sl.s}) rotateY(${sl.ry}deg) rotateX(${sl.rx}deg)`;
      el.style.opacity = Math.abs(off) > max ? 0 : sl.o;
      el.style.zIndex = 10 - Math.abs(off);
      el.style.pointerEvents = sl.o ? 'auto' : 'none';
      el.querySelector('.spin').style.transform = `rotate(${sl.r}deg)`;
      el.classList.toggle('is-active', off === 0);
    });
  }

  /* ---------- Library text ---------- */
  const titleEl = $('.info-title');
  const quotesEl = $('.quotes');
  const stars = (r) => '★'.repeat(Math.floor(r)) + (r % 1 ? '☆' : '');

  function setTheme(p) {
    root.style.setProperty('--accent', p.accent);
    root.style.setProperty('--tint', p.tint);
  }

  function renderInfo(first) {
    const p = S[active];
    setTheme(p);
    $('.count b').textContent = pad(active + 1);
    $('.preview-btn').disabled = !p.url;
    $('.count span').textContent = pad(N);
    const apply = () => {
      titleEl.querySelector('span').textContent = p.name.split(' — ')[0];
      document.querySelectorAll('.info-table [data-k]').forEach((dd) => (dd.textContent = p[dd.dataset.k]));
      quotesEl.innerHTML = p.quotes.map(([k, q, r]) =>
        `<div class="quote"><div class="stars" aria-label="${r} of 5">${stars(r)}</div><small>${k}</small><p>“${q}”</p></div>`).join('');
      // park the new title below (no transition), then let it rise into place
      titleEl.classList.remove('out');
      titleEl.classList.add('below');
      titleEl.getBoundingClientRect();
      titleEl.classList.remove('below');
      $('.info').classList.remove('out');
      quotesEl.classList.remove('out');
    };
    if (first) return apply();
    titleEl.classList.add('out');
    $('.info').classList.add('out');
    quotesEl.classList.add('out');
    clearTimeout(renderInfo.t);
    renderInfo.t = setTimeout(apply, 320);
  }

  function go(step) {
    active = (active + step + N) % N;
    layout();
    renderInfo();
    scribbleSoon();
  }
  function goTo(i) { if (i !== active) { active = i; layout(); renderInfo(); scribbleSoon(); } }

  /* ---------- Hand-drawn stroke around a disc ---------- */
  const scrib = $('#scribble');
  const scribPath = $('path', scrib);
  let scribTimer, scribTarget = null;

  function scribblePath(cx, cy, rx, ry) {
    // ~1.2 loops of a wobbly ellipse that drifts, like a quick pen circle.
    const pts = [];
    const turns = 1.18 + Math.random() * 0.1;
    const steps = 64;
    const a0 = -Math.PI * (0.55 + Math.random() * 0.2);
    const ph = Math.random() * 6;
    const tilt = (Math.random() - 0.5) * 0.35;
    for (let k = 0; k <= steps; k++) {
      const t = k / steps;
      const a = a0 + t * turns * Math.PI * 2;
      const wob = 1 + 0.035 * Math.sin(a * 3 + ph) + 0.02 * Math.sin(a * 7 + ph * 2);
      const grow = 1 + 0.07 * t - 0.03;          // second loop lands slightly outside the first
      const ox = 0.04 * rx * t, oy = -0.05 * ry * t; // drift
      const ex = Math.cos(a) * rx * wob * grow, ey = Math.sin(a) * ry * wob * grow;
      pts.push([cx + ox + ex * Math.cos(tilt) - ey * Math.sin(tilt), cy + oy + ex * Math.sin(tilt) + ey * Math.cos(tilt)]);
    }
    // Catmull-Rom -> cubic Bezier for a smooth ink line
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let k = 0; k < pts.length - 1; k++) {
      const p0 = pts[k - 1] || pts[k], p1 = pts[k], p2 = pts[k + 1], p3 = pts[k + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  }

  function drawScribble(el) {
    if (!el || !library.classList.contains('is-shown')) return;
    scribTarget = el;
    const r = el.getBoundingClientRect();
    const box = scrib.getBoundingClientRect();
    scribPath.setAttribute('d', scribblePath(r.left - box.left + r.width / 2, r.top - box.top + r.height / 2, r.width / 2 + 16, r.height / 2 + 12));
    scrib.classList.remove('draw', 'erase');
    scrib.getBoundingClientRect();
    scrib.classList.add('draw');
  }
  function eraseScribble() {
    scribTarget = null;
    if (scrib.classList.contains('draw')) { scrib.classList.remove('draw'); scrib.classList.add('erase'); }
  }
  function scribbleSoon() {
    eraseScribble();
    clearTimeout(scribTimer);
    scribTimer = setTimeout(() => drawScribble(discs[active]), 1150);
  }
  discs.forEach((el) => {
    el.addEventListener('pointerenter', () => {
      if (drag || el === scribTarget || Date.now() < movingUntil) return;
      clearTimeout(scribTimer);
      scribTimer = setTimeout(() => drawScribble(el), 60);
    });
    el.addEventListener('pointerleave', () => {
      if (Date.now() < movingUntil) return;
      clearTimeout(scribTimer);
      if (+el.dataset.i !== active) scribTimer = setTimeout(() => drawScribble(discs[active]), 250);
    });
  });

  /* ---------- Input: arrows, drag, wheel, keys ---------- */
  document.querySelectorAll('.pager .round').forEach((b) => b.addEventListener('click', () => go(+b.dataset.dir)));
  $('.enter-btn').addEventListener('click', () => enter(active));

  let drag = null;
  stage.addEventListener('pointerdown', (e) => {
    drag = { x: e.clientX, moved: 0, target: e.target.closest('.disc') };
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 6 && !stage.classList.contains('dragging')) { stage.classList.add('dragging'); eraseScribble(); clearTimeout(scribTimer); }
    if (Math.abs(dx) > 110) { go(dx < 0 ? 1 : -1); drag.x = e.clientX; drag.moved++; stage.style.transform = ''; return; }
    if (Math.abs(dx) > 6) drag.moved = Math.max(drag.moved, 0.5);
    if (stage.classList.contains('dragging')) stage.style.transform = `translateX(${dx * 0.35}px)`;
  });
  const endDrag = () => {
    if (!drag) return;
    if (!drag.moved && drag.target) {
      const i = +drag.target.dataset.i;
      i === active ? enter(i) : goTo(i);
    }
    const wasDragging = stage.classList.contains('dragging');
    drag = null;
    stage.classList.remove('dragging');
    stage.style.transform = '';
    if (wasDragging) scribbleSoon();
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', () => { drag = null; stage.classList.remove('dragging'); stage.style.transform = ''; scribbleSoon(); });

  let wheelLock = 0;
  library.addEventListener('wheel', (e) => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(d) < 12 || Date.now() < wheelLock) return;
    wheelLock = Date.now() + 900;
    go(d > 0 ? 1 : -1);
  }, { passive: true });

  addEventListener('keydown', (e) => {
    if (!$('.player').hidden) { if (e.key === 'Escape') closePlayer(); return; }
    if (!think.hidden) { if (e.key === 'Escape') closeThink(); return; }
    const inSeries = document.body.classList.contains('in-series');
    if (e.key === 'Escape' && inSeries) location.hash = '#/';
    if (inSeries) {
      if (e.key === 'ArrowRight') location.hash = '#/series/' + S[(cur + 1) % N].slug;
      if (e.key === 'ArrowLeft') location.hash = '#/series/' + S[(cur - 1 + N) % N].slug;
      return;
    }
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'Enter' && document.activeElement === document.body) enter(active);
  });

  addEventListener('resize', () => { layout(); scribbleSoon(); });

  /* ---------- Skills menu ---------- */
  const skills = $('.skills');
  $('.skills-menu').innerHTML = window.SKILLS.map((s) => `<li>${s}</li>`).join('');
  $('.skills > button').addEventListener('click', (e) => {
    e.stopPropagation();
    const open = skills.classList.toggle('is-open');
    e.currentTarget.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', () => skills.classList.remove('is-open'));

  /* ---------- Series interface ---------- */
  let cur = -1;
  const sDisc = $('.series-disc');

  function trackTime(str, i) {
    let h = 0;
    for (const c of str) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return `${2 + (h % 4)}:${pad((h >>> 3) % 60)}`;
  }

  /* "Why I made this": spark -> question -> decisions -> lesson, revealed as you scroll */
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); reveal.unobserve(e.target); } });
  }, { threshold: 0.35 });
  function renderWhy(p) {
    const w = p.why;
    const box = $('.why');
    box.hidden = !w;
    if (!w) return;
    const step = (n, label, body, extra = '') =>
      `<div class="why-step ${extra}"><span class="why-n">${n}</span><div><small>${label}</small>${body}</div></div>`;
    $('.why-steps').innerHTML =
      step('01', 'The spark', `<p>${w.spark}</p>`) +
      step('02', 'The question', `<p class="why-q">“${w.question}”<svg class="why-ink" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 8 C 60 3, 120 11, 180 6 S 270 4, 298 7"/></svg></p>`) +
      step('03', 'The decisions', `<ul>${w.decisions.map((d) => `<li>${d}</li>`).join('')}</ul>`) +
      step('04', 'What it taught me', `<p>${w.learned}</p>`);
    document.querySelectorAll('.why-step').forEach((el) => reveal.observe(el));
  }

  function renderSeries(i) {
    const p = S[i];
    setTheme(p);
    $('.spin', sDisc).innerHTML = `<div class="idle">${discSVG(p)}</div>`;
    $('.series-kicker').innerHTML = `Series <b>${pad(i + 1)}</b> / ${pad(N)} · ${p.since}`;
    $('.series-title').textContent = p.name;
    $('.series-kind').textContent = p.kind;
    $('.series-desc').textContent = p.description;
    $('.series-table').innerHTML = [['Focus', p.focus], ['Scope', p.scope], ['Since', p.since], ['Stack', p.stack.join(' · ')]]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    renderWhy(p);
    $('.tracks').innerHTML = p.tracks.map((t, k) =>
      `<li><span>${pad(k + 1)}</span><span>${t}</span><span>${trackTime(t, k)}</span></li>`).join('');
    const play = $('.play-btn');
    play.disabled = !p.url;
    play.innerHTML = p.url ? '▶&nbsp; Preview ' + p.name.split(' — ')[0] : 'Preview coming soon';
    play.onclick = () => p.url && openPlayer(p);
    const prev = S[(i - 1 + N) % N], next = S[(i + 1) % N];
    const a = $('.sn-prev'), b = $('.sn-next');
    a.href = '#/series/' + prev.slug; a.textContent = '← ' + prev.name.split(' — ')[0];
    b.href = '#/series/' + next.slug; b.textContent = next.name.split(' — ')[0] + ' →';
    $('.series-body').scrollTop = 0;
    document.title = p.name + ' — Manisha Baroliya';
  }

  /* Intro curtain: rules draw across, title splits onto two lines, disc rises. */
  const curtain = $('.curtain');
  let curtainT = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cDisc = $('.c-disc', curtain);
  function playCurtain(p, swap, land) {
    curtainT.forEach(clearTimeout);
    if (reduce) { swap(); land(); return; }
    const words = p.name.split(' — ')[0].split(' ');
    const cut = Math.ceil(words.length / 2);
    $('.c-w1 span', curtain).textContent = words.slice(0, cut).join(' ');
    $('.c-w2 span', curtain).textContent = words.slice(cut).join(' ') || '';
    $('.spin', cDisc).innerHTML = `<div class="idle">${discSVG(p)}</div>`;
    // snap everything back to the start pose with no transition, so each run begins below the screen
    curtain.classList.add('reset');
    cDisc.style.transform = '';
    curtain.classList.remove('on', 'leave');
    curtain.getBoundingClientRect();
    curtain.classList.remove('reset');
    curtain.classList.add('on');
    curtainT = [
      // 1) rules draw, title splits in, disc rises (CSS, ~1.3s)
      setTimeout(() => {
        // 2) page renders underneath; the disc glides to its exact spot on the page
        swap();
        const a = cDisc.getBoundingClientRect();
        const b = sDisc.getBoundingClientRect();
        const k = b.width / a.width;
        const dx = b.left + b.width / 2 - (a.left + a.width / 2);
        const dy = b.top + b.height / 2 - (a.top + a.height / 2);
        cDisc.style.transform = `translate(${dx}px, ${dy}px) translate(-50%, 58%) scale(${k})`;
        curtain.classList.add('leave');
      }, 1300),
      // 3) hand over to the real disc at the same angle, then drop the curtain
      setTimeout(() => {
        const from = $('.idle', cDisc).getAnimations()[0];
        const to = $('.idle', sDisc).getAnimations()[0];
        if (from && to) to.currentTime = from.currentTime;
        land();
        curtain.classList.remove('on', 'leave');
      }, 1300 + 900)
    ];
  }

  function enter(i) { location.hash = '#/series/' + S[i].slug; }

  function showSeries(i) {
    const fromLibrary = !document.body.classList.contains('in-series');
    const changed = i !== cur;
    cur = i;
    setTheme(S[i]);
    document.body.classList.add('in-series');
    series.setAttribute('aria-hidden', 'false');
    $('.nav a').classList.remove('is-active');
    if (fromLibrary) { goTo(i); eraseScribble(); }
    if (fromLibrary || changed) {
      playCurtain(S[i], () => {
        // swap pages behind the curtain; the page disc waits hidden until the flying disc lands on it
        if (changed) renderSeries(i);
        sDisc.classList.add('waiting');
        sDisc.classList.remove('flip');
        sDisc.style.transform = '';
        series.classList.remove('is-shown');
        library.classList.remove('is-shown');
        series.getBoundingClientRect();
        series.classList.add('is-shown');
      }, () => sDisc.classList.remove('waiting'));
    }
  }

  function showLibrary() {
    curtainT.forEach(clearTimeout);
    curtain.classList.remove('on', 'leave');
    sDisc.classList.remove('waiting');
    if (cur >= 0) goTo(cur);
    scribbleSoon();
    document.body.classList.remove('in-series');
    series.classList.remove('is-shown');
    series.setAttribute('aria-hidden', 'true');
    library.classList.add('is-shown');
    $('.nav a').classList.add('is-active');
    setTheme(S[active]);
    document.title = 'Manisha Baroliya — Game Library';
    cur = -1;
  }

  function route() {
    const m = location.hash.match(/^#\/series\/([\w-]+)/);
    const i = m ? S.findIndex((p) => p.slug === m[1]) : -1;
    i >= 0 ? showSeries(i) : showLibrary();
  }
  addEventListener('hashchange', route);

  /* ---------- Thinking panel ---------- */
  const think = $('.think');
  const T = window.THINKING;
  $('.think-intro').textContent = T.intro;
  $('.think-points').innerHTML = T.points.map(([h, b], k) =>
    `<li style="--d:${0.12 + k * 0.07}s"><span>${pad(k + 1)}</span><div><h3>${h}</h3><p>${b}</p></div></li>`).join('');
  let lastFocus = null;
  function openThink() {
    lastFocus = document.activeElement;
    think.hidden = false;
    think.getBoundingClientRect();
    think.classList.add('open');
    $('.think-close').focus();
  }
  function closeThink() {
    think.classList.remove('open');
    setTimeout(() => { if (!think.classList.contains('open')) think.hidden = true; }, 450);
    if (lastFocus) lastFocus.focus();
  }
  const ME = window.ME;
  $('.hello-bio').textContent = ME.bio;
  $('.hello-links').innerHTML = ME.links.map(([l, u]) =>
    `<li><a href="${u}" target="_blank" rel="noopener">${l}<span aria-hidden="true">↗</span></a></li>`).join('');
  $('.think-btn').addEventListener('click', () => { openThink(); $('.think-panel').scrollTop = 0; });
  $('.hello-btn').addEventListener('click', () => {
    openThink();
    setTimeout(() => $('#hello').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }), 350);
  });
  $('.think-close').addEventListener('click', closeThink);
  $('.think-backdrop').addEventListener('click', closeThink);

  /* ---------- Preview player ---------- */
  const player = $('.player');
  const pFrame = $('iframe', player);
  let pTimer;
  function openPlayer(p) {
    if (!p.url) return;
    $('.player-title').textContent = p.name;
    $('.player-disc').innerHTML = discSVG(p);
    $('.pl-disc').innerHTML = discSVG(p);
    $('.player-open').href = p.url;
    const note = $('.player-note');
    note.hidden = !p.note;
    note.textContent = p.note || '';
    setDevice('desktop');
    player.classList.add('loading');
    pFrame.src = p.url;
    player.hidden = false;
    player.getBoundingClientRect();
    player.classList.add('open');
    $('.player-close').focus();
  }
  pFrame.addEventListener('load', () => {
    if (pFrame.src.endsWith('about:blank')) return;
    clearTimeout(pTimer);
    pTimer = setTimeout(() => player.classList.remove('loading'), 250);
  });
  function setDevice(d) {
    $('.player-frame').dataset.dev = d;
    document.querySelectorAll('.player-devices button').forEach((b) => b.classList.toggle('is-on', b.dataset.dev === d));
  }
  document.querySelectorAll('.player-devices button').forEach((b) => b.addEventListener('click', () => setDevice(b.dataset.dev)));
  $('.player-reload').addEventListener('click', () => { player.classList.add('loading'); pFrame.src = pFrame.src; });
  function closePlayer() {
    player.classList.remove('open');
    setTimeout(() => { player.hidden = true; pFrame.src = 'about:blank'; }, 400);
  }
  $('.player-close').addEventListener('click', closePlayer);
  $('.player-backdrop').addEventListener('click', closePlayer);
  $('.preview-btn').addEventListener('click', () => openPlayer(S[active]));

  /* ---------- Start ---------- */
  stage.classList.add('no-anim');
  layout();
  stage.getBoundingClientRect();
  requestAnimationFrame(() => stage.classList.remove('no-anim'));
  renderInfo(true);
  route();
})();
