/* iO.GENIX — interactive "De Toledo a Europa" map. Needs EU (js/eu.js) and EUM_T (page texts). */
(function () {
  const C = .866, S = .5;
  const P = (x, y, z) => [50 + (x - y) * C, 92 + (x + y) * S - z];
  const pts = a => a.map(p => P(...p).map(v => v.toFixed(1)).join(',')).join(' ');
  const pg = (a, f, st) => `<polygon points="${pts(a)}" fill="${f}"${st ? ` stroke="${st}" stroke-width=".6"` : ''}/>`;
  const box = (x, y, z, w, d, h, c) => {
    const [t, l, r] = c;
    return pg([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], l) +
      pg([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], r) +
      pg([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], t);
  };
  const G = ['#4c525a', '#30343a', '#24272c'], GD = ['#ffd24d', '#d9a92a', '#b48714'], GL = ['rgba(200,230,255,.16)', 'rgba(200,230,255,.10)', 'rgba(200,230,255,.13)'];
  const ring = (r, z, a0 = 0, a1 = 360, n = 40) => { const o = []; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; o.push([r * Math.cos(a), r * Math.sin(a), z]) } return o };
  const shadow = (rx = 34, ry = 14) => `<ellipse cx="50" cy="94" rx="${rx}" ry="${ry}" fill="rgba(0,0,0,.45)"/>`;

  const B = {
    factory() {
      let s = shadow(40, 16) + box(-26, -15, 0, 52, 30, 18, G);
      for (let i = 0; i < 3; i++) s += box(-26 + i * 17.3, -15, 18, 15, 30, 6, ['#5a6068', '#383c42', 'rgba(255,210,77,.55)']);
      for (let i = 0; i < 5; i++) s += pg([[-22 + i * 10, 15, 6], [-16 + i * 10, 15, 6], [-16 + i * 10, 15, 12], [-22 + i * 10, 15, 12]], 'rgba(255,210,77,.8)');
      s += box(12, -13, 24, 7, 7, 24, ['#5a6068', '#3a3e44', '#2c2f34']) + box(12, -13, 46, 7, 7, 2, GD);
      const [cx, cy] = P(15.5, -9.5, 50);
      s += [0, 1, 2].map(i => `<circle class="sm" style="animation-delay:${i * .8}s" cx="${cx}" cy="${cy}" r="4" fill="rgba(230,232,235,.55)"/>`).join('');
      return s;
    },
    padel() {
      let s = shadow(42, 18) + box(-30, -17, 0, 60, 34, 2, ['#1f63b0', '#174a83', '#123a68']);
      s += `<polyline points="${pts([[-30, 0, 2.1], [30, 0, 2.1]])}" stroke="#fff" stroke-width=".8" fill="none"/>`;
      s += `<polyline points="${pts([[-15, -17, 2.1], [-15, 17, 2.1]])} ${''}" stroke="#fff" stroke-width=".6" fill="none"/><polyline points="${pts([[15, -17, 2.1], [15, 17, 2.1]])}" stroke="#fff" stroke-width=".6" fill="none"/>`;
      s += box(-30, -17, 2, 1.5, 34, 13, GL) + box(-30, -17, 2, 60, 1.5, 10, GL);
      s += pg([[0, -17, 2], [0, 17, 2], [0, 17, 7], [0, -17, 7]], 'rgba(255,255,255,.35)', 'rgba(255,255,255,.8)');
      s += box(28.5, -17, 2, 1.5, 34, 13, GL);
      s += `<circle cx="${P(8, 6, 9)[0]}" cy="${P(8, 6, 9)[1]}" r="1.8" fill="#e8ff3c"/>`;
      return s;
    },
    stadium() {
      const R = 34, r = 22, h = 14;
      let s = shadow(46, 22);
      s += pg(ring(R, 0, -45, 135).concat(ring(R, h, 135, -45)), '#2a2e33');
      s += `<path fill-rule="evenodd" fill="#565c64" stroke="#ffd24d" stroke-width=".9" d="M${pts(ring(R, h)).replace(/ /g, 'L')}Z M${pts(ring(r, h)).replace(/ /g, 'L')}Z"/>`;
      s += pg(ring(r, 3, 135, 315).concat(ring(r, h, 315, 135)), '#3a3f46');
      s += pg(ring(r - .5, 3), '#2f8f4e');
      s += `<polyline points="${pts([[-r * .7, r * .7, 3.1], [r * .7, -r * .7, 3.1]])}" stroke="rgba(255,255,255,.8)" stroke-width=".7" fill="none"/>`;
      s += `<ellipse cx="50" cy="${P(0, 0, 3.1)[1]}" rx="${7 * C * 1.15}" ry="${7 * S * 1.15}" stroke="rgba(255,255,255,.8)" stroke-width=".7" fill="none"/>`;
      [[-R, 0], [0, -R], [R, 0], [0, R]].forEach(([x, y]) => {
        const a = P(x * .92, y * .92, h), b = P(x * .92, y * .92, h + 20);
        s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#8a9098" stroke-width="1.2"/><rect x="${b[0] - 3}" y="${b[1] - 2}" width="6" height="3" fill="#ffd24d"/><circle class="gl" cx="${b[0]}" cy="${b[1]}" r="6" fill="rgba(255,226,120,.35)"/>`;
      });
      return s;
    },
    gym() {
      let s = shadow(36, 16) + box(-20, -16, 0, 40, 32, 26, G) + box(-20, -16, 26, 40, 32, 3, GD);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) s += pg([[-16 + i * 9, 16, 6 + r * 9], [-10 + i * 9, 16, 6 + r * 9], [-10 + i * 9, 16, 12 + r * 9], [-16 + i * 9, 16, 12 + r * 9]], 'rgba(255,210,77,.75)');
      s += pg([[20, -9, 12.5], [20, 9, 12.5], [20, 9, 14.5], [20, -9, 14.5]], '#ffd24d');
      [-10, -7, 7, 10].forEach((y, i) => { const hh = i % 3 === 0 ? 4 : 6; s += pg([[20, y - 1, 13.5 - hh], [20, y + 1, 13.5 - hh], [20, y + 1, 13.5 + hh], [20, y - 1, 13.5 + hh]], '#ffd24d') });
      return s;
    },
    shop() {
      let s = shadow(32, 14) + box(-18, -14, 0, 36, 28, 20, G) + box(-18, -14, 20, 36, 28, 3, GD);
      s += pg([[-4, 14, 0], [5, 14, 0], [5, 14, 11], [-4, 14, 11]], '#15171a');
      s += pg([[-15, 14, 4], [-7, 14, 4], [-7, 14, 11], [-15, 14, 11]], 'rgba(255,210,77,.7)') + pg([[8, 14, 4], [15, 14, 4], [15, 14, 11], [8, 14, 11]], 'rgba(255,210,77,.7)');
      for (let i = 0; i < 6; i++) s += pg([[-18 + i * 6, 14, 16], [-12 + i * 6, 14, 16], [-12 + i * 6, 21, 12], [-18 + i * 6, 21, 12]], i % 2 ? '#f4f4f4' : '#ffd24d');
      return s;
    },
    warehouse() {
      let s = shadow(40, 17) + pg([[-26, -16, 14], [26, -16, 14], [26, 0, 23], [-26, 0, 23]], '#3d4249');
      s += box(-26, -16, 0, 52, 32, 14, G);
      s += pg([[-26, 16, 14], [26, 16, 14], [26, 0, 23], [-26, 0, 23]], '#555b63') + pg([[26, -16, 14], [26, 16, 14], [26, 0, 23]], '#2b2e33');
      [-9, 3].forEach(y => s += pg([[26, y, 0], [26, y + 9, 0], [26, y + 9, 10], [26, y, 10]], 'none', '#ffd24d'));
      return s;
    },
    parcel() {
      let s = shadow(16, 7) + box(-8, -8, 0, 16, 16, 15, ['#e4b65a', '#c2903a', '#a5782c']);
      s += pg([[-8, -1, 15.1], [8, -1, 15.1], [8, 1, 15.1], [-8, 1, 15.1]], 'rgba(255,255,255,.55)');
      return s;
    }
  };

  const curve = (a, b, k = .22) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1]; return `M${a[0]},${a[1]} Q${mx + dy * k},${my - dx * k} ${b[0]},${b[1]}` };
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.initEUM = function (root, T, opt = {}) {
    const deck = !!opt.deck, home = EU.p.toledo;
    const yes = new Set(T.countries);
    const list = document.createElement('ol'); list.className = 'eum-l';
    list.innerHTML = T.stops.map((s, i) => `<li><button type="button" data-i="${i}" aria-controls="${root.id || ''}"><b>${s.t}</b><small>${s.s}</small><p>${s.d}</p></button></li>`).join('');
    const st = document.createElement('div'); st.className = 'eum-s'; st.setAttribute('aria-hidden', 'true');
    let svg = `<svg viewBox="0 0 ${EU.w} ${EU.h}" preserveAspectRatio="xMidYMid meet"><g>`;
    svg += EU.c.map(([n, d]) => `<path class="ct${yes.has(n) ? ' y' : ''}" data-n="${n}" d="${d}"/>`).join('') + '</g><g>';
    const dests = new Set(); T.stops.forEach(s => s.b.forEach(b => b[1] !== 'toledo' && dests.add(b[1])));
    dests.forEach(k => { svg += `<path class="rt" data-k="${k}" d="${curve(home, EU.p[k], k.startsWith('c_') ? .12 : .22)}"/>` });
    svg += '</g><g>';
    dests.forEach(k => { const p = EU.p[k]; svg += `<circle class="pin${k.startsWith('c_') ? ' sm' : ''}" data-k="${k}" cx="${p[0]}" cy="${p[1]}" r="${k.startsWith('c_') ? 2.6 : 4}"/>` });
    svg += `<circle class="pu" cx="${home[0]}" cy="${home[1]}" r="6"/><circle class="pin o" data-k="toledo" cx="${home[0]}" cy="${home[1]}" r="6.5"/>`;
    svg += `<circle class="dot" r="4"><animateMotion dur="2.2s" repeatCount="indefinite" path="M0,0"/></circle>`;
    dests.forEach(k => { const p = EU.p[k]; svg += `<circle class="hit" data-k="${k}" cx="${p[0]}" cy="${p[1]}" r="16"/>` });
    svg += `<circle class="hit" data-k="toledo" cx="${home[0]}" cy="${home[1]}" r="18"/></g></svg>`;
    st.innerHTML = `<div class="eum-p">${svg}</div><div class="eum-v"></div><div class="eum-o"></div>`;
    root.append(list, st);
    const pl = st.querySelector('.eum-p'), ov = st.querySelector('.eum-o'), dot = st.querySelector('.dot'), mo = dot.querySelector('animateMotion');
    const pin = k => st.querySelector(`.pin[data-k="${k}"]`);
    // buildings
    const bs = [];
    T.stops.forEach((s, i) => s.b.forEach(([type, k, dx = 0, sc = 1], j) => {
      const el = document.createElement('div'); el.className = 'bd b-' + type;
      el.innerHTML = `<svg viewBox="0 0 100 110">${B[type]()}</svg>` + (j === 0 && s.tag ? `<span class="tag">${s.tag}</span>` : '');
      el.style.setProperty('--s', sc); el.style.transitionDelay = (j * 70) + 'ms';
      ov.append(el); bs.push({ el, k, dx, stop: i });
    }));
    let cur = -1, raf = 0, until = 0;
    const upd = () => {
      const R = ov.getBoundingClientRect(), f = R.width / ov.offsetWidth || 1;
      bs.forEach(b => { const r = pin(b.k).getBoundingClientRect(); b.el.style.left = ((r.left + r.width / 2 - R.left) / f + b.dx) + 'px'; b.el.style.top = ((r.top + r.height / 2 - R.top) / f) + 'px' });
    };
    const loop = () => { upd(); if (performance.now() < until) raf = requestAnimationFrame(loop); else raf = 0 };
    const kick = ms => { until = performance.now() + ms; if (!raf) raf = requestAnimationFrame(loop) };
    const cam = s => {
      const W = st.offsetWidth, H = st.offsetHeight, k = s.z || 1;
      if (!W || !H) return;
      let tx = 0, ty = 0;
      if (s.c) { const p = EU.p[s.c]; tx = (.5 - p[0] / EU.w) * W; ty = (.5 - p[1] / EU.h) * H }
      const mx = W / 2 * (1 - 1 / k) + W * .04, my = H / 2 * (1 - 1 / k) + H * .06;
      tx = Math.max(-mx, Math.min(mx, tx)); ty = Math.max(-my, Math.min(my, ty));
      const tilt = W < 560 ? 18 : 30;
      pl.style.transform = `perspective(${Math.round(W * 1.7)}px) rotateX(${tilt}deg) scale(${k}) translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px)`;
    };
    const go = i => {
      if (i === cur) return; cur = i; const s = T.stops[i];
      list.querySelectorAll('li').forEach((li, j) => { li.classList.toggle('on', j === i); li.querySelector('button').setAttribute('aria-current', j === i ? 'true' : 'false') });
      const ks = new Set(s.b.map(b => b[1]));
      st.querySelectorAll('.rt').forEach(r => r.classList.toggle('on', ks.has(r.dataset.k)));
      st.querySelectorAll('.pin').forEach(p => p.classList.toggle('on', ks.has(p.dataset.k)));
      st.querySelectorAll('.ct').forEach(c => c.classList.toggle('h', (s.hl || []).includes(c.dataset.n)));
      bs.forEach(b => b.el.classList.toggle('on', b.stop === i));
      const first = [...ks].find(k => k !== 'toledo');
      if (first && !RM) { const r = st.querySelector(`.rt[data-k="${first}"]`); mo.setAttribute('path', r.getAttribute('d')); dot.style.opacity = 1; try { mo.beginElement() } catch (e) { } } else dot.style.opacity = 0;
      cam(s); kick(1700);
    };
    // auto tour
    let vis = deck, hover = false, timer = 0;
    const tick = () => { clearTimeout(timer); timer = setTimeout(() => { const shown = root.checkVisibility ? root.checkVisibility({ visibilityProperty: true }) : true; if (vis && shown && !hover && !RM) go((cur + 1) % T.stops.length); tick() }, cur === 0 ? 5200 : 4200) };
    if (!deck) new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; if (vis) { upd(); tick() } }), { threshold: .3 }).observe(st);
    root.addEventListener('pointerenter', () => hover = true); root.addEventListener('pointerleave', () => { hover = false; tick() });
    list.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { go(+b.dataset.i); tick() } });
    st.querySelectorAll('.hit').forEach(h => h.addEventListener('pointerenter', () => { const k = h.dataset.k, i = T.stops.findIndex(s => s.b.some(b => b[1] === k)); if (i > -1) go(i) }));
    addEventListener('resize', () => { if (cur > -1) cam(T.stops[cur]); kick(300) });
    root.eumShow = () => { vis = true; if (cur > -1) cam(T.stops[cur]); kick(1700); tick() };
    go(0); tick();
    return root;
  };
})();
