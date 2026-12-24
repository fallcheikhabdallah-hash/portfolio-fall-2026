/* Portfolio : construit la page à partir de js/data.js. Aucune dépendance. */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  const D = window.PORTFOLIO;
  if (!D) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  const fullName = D.name.join(' ');
  const initials = D.name.map((p) => p.charAt(0).toUpperCase()).join('');
  const ctx = Object.assign({}, D, { fullName, initials });
  document.title = fullName;

  /* Textes liés à data.js : data-bind="chemin.vers.valeur" */
  const get = (o, path) => path.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  $$('[data-bind]').forEach((n) => {
    const v = get(ctx, n.dataset.bind);
    if (v != null) n.textContent = v;
  });

  /* Thème clair / sombre */
  const themeBtn = $('#theme-toggle');
  const themeMeta = $('meta[name="theme-color"]');
  const THEME_COLORS = { light: '#F5F6F8', dark: '#0D0F15' };
  const readTheme = () => {
    try {
      const s = localStorage.getItem('theme');
      if (s === 'light' || s === 'dark') return s;
    } catch (e) { /* stockage indisponible */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };
  const applyTheme = (t) => {
    root.dataset.theme = t;
    themeBtn.setAttribute('aria-pressed', String(t === 'dark'));
    if (themeMeta) themeMeta.setAttribute('content', THEME_COLORS[t]);
  };
  applyTheme(readTheme());
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) { /* ignoré */ }
  });

  /* Menu mobile */
  const header = $('.site-header');
  const menuBtn = $('#menu-toggle');
  const setMenu = (open) => {
    header.classList.toggle('nav-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('nav-open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* Grand titre : une ligne par mot */
  const nameEl = $('[data-name]');
  nameEl.textContent = '';
  nameEl.setAttribute('aria-label', fullName);
  D.name.forEach((part, i) => {
    const line = el('span', 'line');
    line.setAttribute('aria-hidden', 'true');
    const word = el('span', null, part);
    word.style.setProperty('--i', i);
    line.append(word);
    nameEl.append(line);
  });

  /* Photos : si une image manque, le monogramme prend le relais */
  $$('img[data-fallback]').forEach((img) => {
    const missing = () => {
      img.hidden = true;
      const fig = img.closest('.portrait');
      if (fig) fig.classList.add('portrait--empty');
    };
    img.addEventListener('error', missing);
    if (img.complete && img.naturalWidth === 0) missing();
  });

  /* Bande qui défile */
  const track = $('#marquee');
  const items = [].concat(D.marquee, D.marquee);
  for (let k = 0; k < 2; k++) {
    const group = el('div', 'marquee__group');
    if (k === 1) group.setAttribute('aria-hidden', 'true');
    items.forEach((t) => {
      group.append(el('span', 'marquee__item', t));
      const dot = el('span', 'marquee__dot');
      dot.setAttribute('aria-hidden', 'true');
      group.append(dot);
    });
    track.append(group);
  }

  /* À propos */
  const aboutText = $('#about-text');
  D.about.forEach((t) => aboutText.append(el('p', null, t)));
  const renderFacts = (dl, rows) => {
    dl.textContent = '';
    rows.forEach((r) => {
      if (!r.value) return;
      const row = el('div', 'facts__row');
      row.append(el('dt', null, r.label), el('dd', null, r.value));
      dl.append(row);
    });
  };
  renderFacts($('#facts'), D.facts);

  /* Photo de la section à propos : photo-costume.png si elle existe, sinon photo.png */
  const aboutPhoto = $('#about-photo');
  if (aboutPhoto) {
    if (D.aboutPhoto) aboutPhoto.src = D.aboutPhoto;
    aboutPhoto.addEventListener('error', () => {
      if (D.aboutPhotoFallback && !aboutPhoto.src.endsWith(D.aboutPhotoFallback)) {
        aboutPhoto.src = D.aboutPhotoFallback;
      } else {
        aboutPhoto.hidden = true;
      }
    });
  }

  /* Accueil : si assets/photo-costume.png existe, elle remplace aussi la photo du centre */
  const heroPhoto = $('#portrait-img');
  const heroSrc = D.heroPhoto || D.aboutPhoto;
  if (heroPhoto && heroSrc) {
    const probe = new Image();
    probe.onload = () => { heroPhoto.src = heroSrc; };
    probe.src = heroSrc;
  }

  /* Retour en haut : vraie remontée jusqu'à l'accueil (l'ancre #top est l'en-tête collant) */
  $$('a[href="#top"]').forEach((a) => a.addEventListener('click', (ev) => {
    ev.preventDefault();
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
  }));

  /* Bande d'outils */
  const toolsTrack = $('#tools');
  for (let k = 0; k < 2; k++) {
    const group = el('ul', 'tools__group');
    if (k === 1) group.setAttribute('aria-hidden', 'true');
    D.tools.forEach((t) => {
      const li = el('li', 'tool');
      const badge = el('span', 'tool__badge', t.icon ? '' : t.abbr);
      badge.setAttribute('aria-hidden', 'true');
      if (t.icon) {
        const logo = document.createElement('img');
        logo.src = t.icon;
        logo.alt = '';
        logo.decoding = 'async';
        badge.classList.add('tool__badge--logo');
        logo.addEventListener('error', () => {
          logo.remove();
          badge.classList.remove('tool__badge--logo');
          badge.textContent = t.abbr;
        });
        badge.append(logo);
      }
      const txt = el('span', 'tool__txt');
      txt.append(el('span', 'tool__name', t.name), el('span', 'tool__cat', t.category));
      li.append(badge, txt);
      group.append(li);
    });
    toolsTrack.append(group);
  }

  /* Bandes qui défilent : relance l'animation si le navigateur l'a figée (retour sur l'onglet, page restaurée) */
  const restartBands = () => {
    $$('.tools__track, .marquee__track').forEach((tr) => {
      tr.style.animation = 'none';
      void tr.offsetWidth;
      tr.style.animation = '';
    });
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) restartBands(); });
  window.addEventListener('pageshow', (ev) => { if (ev.persisted) restartBands(); });

  /* Compétences */
  const skills = $('#skills');
  D.skills.forEach((g) => {
    const box = el('div', 'skills__group');
    box.append(el('h3', 'skills__name', g.group));
    const ul = el('ul', 'skills__list');
    g.items.forEach((t) => ul.append(el('li', null, t)));
    box.append(ul);
    skills.append(box);
  });

  /* Projets */
  const makeCover = (p, wide) => {
    const c = el('div', 'cover' + (wide ? ' cover--wide' : ''));
    const pal = p.palette || ['#FF5B14', '#4B3FE0', '#1B1340'];
    c.style.setProperty('--c1', pal[0]);
    c.style.setProperty('--c2', pal[1]);
    c.style.setProperty('--c0', pal[2]);
    const coverSrc = p.logo || p.image || p.cover || (p.gallery || []).filter(Boolean)[0];
    if (coverSrc) {
      const img = document.createElement('img');
      img.src = coverSrc;
      img.alt = '';
      img.loading = 'lazy';
      img.addEventListener('error', () => { img.remove(); c.classList.remove('cover--image'); });
      c.classList.add('cover--image');
      if (p.logo) c.classList.add('cover--logo'); else if (!p.image) c.classList.add('cover--doc');
      c.append(img);
    } else {
      const glyph = el('span', 'cover__glyph', p.title.charAt(0));
      glyph.setAttribute('aria-hidden', 'true');
      c.append(glyph);
    }
    if (p.draft) c.append(el('span', 'badge', 'Exemple'));
    return c;
  };

  /* Cartes en éventail dans la fenêtre d'un projet */
  const makeFan = (p, onPick) => {
    const pal = p.palette || ['#E9C46A', '#2E8BA6', '#0B2F3E'];
    const fan = el('div', 'fan');
    const imgs = (p.gallery || []).filter(Boolean);
    const cards = [];
    const solid = (bg, fg, extra) => { const c = el('div', 'fan__card'); c.style.background = bg; c.style.color = fg; if (extra) extra(c); return c; };
    const label = (c, t, s) => { c.append(el('strong', null, t)); if (s) c.append(el('small', null, s)); };
    cards.push(solid(pal[1], '#F1EEDF', (c) => { const r = el('span', 'fan__ring'); c.append(r); label(c, p.category); }));
    cards.push(solid('#F1EEDF', '#0B3040', (c) => label(c, 'Rôle', p.role)));
    const main = solid(pal[2], '#F1EEDF', (c) => {
      c.classList.add('fan__card--main');
      const g = el('span', 'fan__glyph', p.title.charAt(0)); g.style.color = pal[0]; g.setAttribute('aria-hidden', 'true'); c.append(g);
      label(c, p.title);
    });
    if (p.image) { const im = document.createElement('img'); im.src = p.image; im.alt = ''; im.addEventListener('error', () => im.remove()); main.prepend(im); }
    cards.push(main);
    cards.push(solid(pal[0], '#0B3040', (c) => label(c, 'Livrables', (p.deliverables || []).slice(0, 3).join(' · '))));
    cards.push(solid('#0B2F3E', '#F1EEDF', (c) => {
      const sw = el('span', 'fan__swatch'); sw.style.gridTemplateRows = 'repeat(' + pal.length + ', 1fr)';
      pal.forEach((col) => { const s = el('span'); s.style.background = col; sw.append(s); });
      c.append(sw);
    }));
    // Galerie d'images (ex. pages d'un PDF) : la 1re image est la carte centrale, les suivantes l'entourent.
    const doc = imgs.length > 1 || (imgs.length === 1 && !p.image);
    // Carrousel qui tourne : on glisse dans un sens, les pages défilent et bouclent (élan à la fin du geste).
    if (doc && imgs.length > 1) {
      fan.classList.add('fan--carousel');
      fan.tabIndex = 0;
      const n = imgs.length;
      const cs = imgs.map((src, i) => {
        const c = el('div', 'fan__card fan__card--doc');
        const im = document.createElement('img'); im.alt = ''; im.draggable = false; im.decoding = 'async';
        // Miniature légère pour le carrousel (la grande page ne se charge que dans la visionneuse) ; chargement à l'approche
        const thumb = /\/page-\d+\.jpg$/.test(src) ? src.replace(/\/([^/]+)$/, '/t/$1') : src;
        im.dataset.src = thumb; im.onerror = () => { if (im.src.indexOf(thumb) !== -1 && thumb !== src) { im.onerror = null; im.src = src; } };
        c.append(im);
        c.setAttribute('aria-label', p.title + ' : page ' + (i + 1));
        fan.append(c); return c;
      });
      const prev = el('button', 'fan__arrow fan__arrow--prev', '‹'); prev.type = 'button'; prev.setAttribute('aria-label', 'Page précédente');
      const next = el('button', 'fan__arrow fan__arrow--next', '›'); next.type = 'button'; next.setAttribute('aria-label', 'Page suivante');
      fan.append(prev, next);
      let pos = 0, drag = false;
      const wrap = (d) => ((d + n / 2) % n + n) % n - n / 2;
      let render = (anim) => {
        const cw = cs[0].offsetWidth || 300, step = cw * 0.62;
        cs.forEach((c, i) => {
          const d = wrap(i - pos), a = Math.abs(d);
          c.style.transition = anim ? '' : 'none';
          const dc = Math.max(-4, Math.min(4, d)); // les pages lointaines restent rangées sur les côtés (elles ne traversent plus tout le carrousel)
          c.style.transform = 'translateX(-50%) translateX(' + (dc * step) + 'px) translateY(' + (Math.min(a, 3) * 12) + 'px) rotate(' + (Math.max(-3, Math.min(3, dc)) * 6) + 'deg) scale(' + Math.max(0.6, 1 - Math.min(a, 4) * 0.13) + ')';
          c.style.visibility = a > 3.2 ? 'hidden' : 'visible';
          c.style.zIndex = String(100 - Math.round(a * 10));
          c.style.opacity = a > 2.7 ? '0' : '1';
          c.style.pointerEvents = a > 2.7 ? 'none' : '';
          c.classList.toggle('is-current', a < 0.5);
          if (a <= 8) { const im = c.firstChild; if (im && im.dataset.src && !im.src) im.src = im.dataset.src; }
        });
      };
      const go = (target) => { pos = target; render(true); };
      prev.addEventListener('click', () => go(Math.round(pos) - 1));
      next.addEventListener('click', () => go(Math.round(pos) + 1));
      fan.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') go(Math.round(pos) - 1); else if (e.key === 'ArrowRight') go(Math.round(pos) + 1); else if (e.key === 'Enter' && onPick) onPick(((Math.round(pos) % n) + n) % n); });
      let sx = 0, sp = 0, moved = false, lastX = 0, lastT = 0, vx = 0;
      fan.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.fan__arrow')) return;
        drag = true; moved = false; sx = lastX = e.clientX; sp = pos; lastT = e.timeStamp; vx = 0;
        fan.setPointerCapture(e.pointerId);
      });
      fan.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const step = (cs[0].offsetWidth || 300) * 0.62, dx = e.clientX - sx;
        if (Math.abs(dx) > 6) moved = true;
        const dt = Math.max(1, e.timeStamp - lastT); vx = 0.8 * vx + 0.2 * ((e.clientX - lastX) / dt); lastX = e.clientX; lastT = e.timeStamp;
        pos = sp - dx / step; render(false);
      });
      const end = (e) => {
        if (!drag) return; drag = false;
        const step = (cs[0].offsetWidth || 300) * 0.62;
        if (moved) go(Math.round(pos - Math.max(-3, Math.min(3, (vx * 220) / step))));
        else {
          const hit = document.elementFromPoint(e.clientX, e.clientY);
          const t = hit && hit.closest ? hit.closest('.fan__card') : null;
          const i = t ? cs.indexOf(t) : -1;
          if (i >= 0) { const d = wrap(i - pos); if (Math.abs(d) < 0.5) { if (onPick) onPick(i); } else go(pos + d); }
        }
      };
      fan.addEventListener('pointerup', end);
      fan.addEventListener('pointercancel', () => { if (drag) { drag = false; go(Math.round(pos)); } });
      /* Pavé tactile / molette : un balayage horizontal fait tourner les pages */
      let wheelTimer;
      fan.addEventListener('wheel', (e) => {
        const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
        if (!dx) return;
        e.preventDefault();
        pos += dx / ((cs[0].offsetWidth || 300) * 0.62) * 0.9; render(false);
        clearTimeout(wheelTimer); wheelTimer = setTimeout(() => go(Math.round(pos)), 140);
      }, { passive: false });
      /* Indices pour l'utilisateur : invitation à glisser, points de position, petit mouvement d'appel */
      const T = (D.sections && D.sections.projects) || {};
      const hint = el('div', 'fan__hint');
      hint.append(el('span', 'fan__hint-arrow', '‹'), el('span', 'fan__hint-text', T.swipeHint || 'Glisse pour feuilleter les pages'), el('span', 'fan__hint-short', T.swipeHintShort || 'Glisse pour feuilleter'), el('span', 'fan__hint-arrow', '›'));
      const dots = el('div', 'fan__dots');
      const dotEls = cs.map((c, i) => {
        const b = el('button', 'fan__dot'); b.type = 'button'; b.setAttribute('aria-label', 'Page ' + (i + 1));
        b.addEventListener('pointerdown', (e) => e.stopPropagation());
        b.addEventListener('click', () => { dismissHint(); go(pos + wrap(i - pos)); });
        dots.append(b); return b;
      });
      fan.append(hint, dots);
      const dismissHint = () => hint.classList.add('is-gone');
      ['pointerdown', 'wheel', 'keydown'].forEach((t) => fan.addEventListener(t, dismissHint, { passive: true }));
      prev.addEventListener('click', dismissHint); next.addEventListener('click', dismissHint);
      const markDots = () => { const k = ((Math.round(pos) % n) + n) % n; dotEls.forEach((d, i) => d.classList.toggle('is-current', i === k)); };
      const baseRender = render;
      render = (anim) => { baseRender(anim); markDots(); };
      render(false);
      fan.nudge = () => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        setTimeout(() => { if (!fan.isConnected || drag || hint.classList.contains('is-gone')) return; pos = 0.32; render(true); setTimeout(() => { if (!drag && !hint.classList.contains('is-gone')) { pos = 0; render(true); } }, 520); }, 650);
      };

      /* Option « suivre la souris » : près des bords, les pages défilent dans ce sens (plus on est proche du coin, plus ça va vite) */
      const follow = el('button', 'fan__follow', '↔ Défilement au bord');
      follow.type = 'button'; follow.setAttribute('aria-pressed', 'true');
      let followOn = true;
      try { followOn = localStorage.getItem('fan-follow') !== 'off'; } catch (e) { /* stockage indisponible */ }
      const paint = () => { follow.setAttribute('aria-pressed', String(followOn)); follow.classList.toggle('is-off', !followOn); };
      paint();
      fan.append(follow);
      let edgeV = 0, raf = 0, snapTimer;
      let lastTs = 0;
      const loop = (ts) => {
        raf = 0;
        if (!edgeV || !fan.isConnected) { lastTs = 0; return; }
        // vitesse liée au temps (et non au nombre d'images) : même rapidité quel que soit l'écran ou la charge
        const k = lastTs ? Math.min(64, ts - lastTs) / 16.67 : 1; lastTs = ts;
        pos += edgeV * k; render(false);
        raf = requestAnimationFrame(loop);
      };
      const stopEdge = () => { if (!edgeV) return; edgeV = 0; clearTimeout(snapTimer); snapTimer = setTimeout(() => { if (!drag && !edgeV) go(Math.round(pos)); }, 60); };
      follow.addEventListener('click', () => { followOn = !followOn; paint(); try { localStorage.setItem('fan-follow', followOn ? 'on' : 'off'); } catch (e) { /* ignoré */ } if (!followOn) stopEdge(); });
      follow.addEventListener('pointerdown', (e) => e.stopPropagation());
      fan.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse' || drag || !followOn) return;
        const r = fan.getBoundingClientRect(), f = (e.clientX - r.left) / r.width, Z = 0.27;
        const v = f < Z ? -((Z - f) / Z) : f > 1 - Z ? (f - (1 - Z)) / Z : 0;
        if (e.target.closest && e.target.closest('.fan__follow')) { stopEdge(); return; }
        if (v === 0) { stopEdge(); return; }
        edgeV = v * Math.abs(v) * 0.085 + v * 0.015;
        clearTimeout(snapTimer);
        if (!raf) raf = requestAnimationFrame(loop);
      });
      fan.addEventListener('pointerleave', stopEdge);
      fan.addEventListener('pointerdown', () => { edgeV = 0; });
      fan.fitShots = () => render(false);
      fan.centerMain = () => render(false);
      render(false);
      return fan;
    }
    if (imgs.length) {
      const place = (src, slot, idx) => {
        const c = el('div', 'fan__card fan__card--doc'); const im = document.createElement('img');
        im.src = src; im.alt = ''; im.addEventListener('error', () => c.remove()); c.append(im);
        if (slot === 2) c.classList.add('fan__card--main');
        if (onPick) { c.tabIndex = 0; c.setAttribute('role', 'button'); c.setAttribute('aria-label', p.title + ' : page ' + (idx + 1)); c.addEventListener('click', () => onPick(idx)); c.addEventListener('keydown', (e) => { if (e.key === 'Enter') onPick(idx); }); }
        cards[slot] = c;
      };
      if (doc) { [2, 1, 3, 0, 4].forEach((slot, k) => { if (imgs[k]) place(imgs[k], slot, k); }); }
      else { imgs.slice(0, 4).forEach((src, i) => place(src, [0, 1, 3, 4][i], i)); }
    }
    // Pages du site : chaque carte montre un aperçu en direct d'une page (clic = ouvre la page).
    const pages = (p.pages || []).filter((x) => x && x.url).slice(0, 5);
    if (pages.length) {
      fan.classList.add('fan--pages');
      const order = [2, 1, 3, 0, 4];
      pages.forEach((pg, i) => {
        const a = el('a', 'fan__card fan__card--page');
        a.href = pg.url; a.target = '_blank'; a.rel = 'noopener';
        a.setAttribute('aria-label', (p.title + ' : ' + pg.label));
        a.addEventListener('click', (e) => { if (onPick) { e.preventDefault(); onPick(i); } });
        const frame = document.createElement('iframe');
        frame.src = pg.url; frame.loading = 'lazy'; frame.tabIndex = -1; frame.title = pg.label;
        frame.setAttribute('aria-hidden', 'true'); frame.referrerPolicy = 'no-referrer';
        const wrap = el('span', 'fan__shot'); wrap.append(frame);
        a.append(wrap, el('span', 'fan__tag', pg.label));
        cards[order[i]] = a;
      });
      for (let k = 0; k < 5; k++) if (!cards[k]) cards[k] = null;
    }
    const rot = [-14, -7, 0, 7, 14], y = [14, 0, -8, 0, 14];
    cards.forEach((c, i) => { if (!c) return; c.style.setProperty('--r', rot[i] + 'deg'); c.style.setProperty('--y', y[i] + 'px'); fan.append(c); });
    fan.fitShots = () => fan.querySelectorAll('.fan__shot').forEach((w) => { const k = w.parentElement.clientWidth / 1100; w.style.transform = 'scale(' + k + ')'; });
    fan.centerMain = () => { const m = fan.querySelector('.fan__card--page'); const mid = fan.children[Math.floor(fan.children.length / 2)]; if (mid && fan.scrollWidth > fan.clientWidth) fan.scrollLeft = mid.offsetLeft - (fan.clientWidth - mid.offsetWidth) / 2; };
    return fan;
  };

  const list = $('#projects');
  const filters = $('#filters');
  const count = $('#count');
  const PS = (D.sections && D.sections.projects) || {};
  const categories = ['Tous'].concat(Array.from(new Set(D.projects.map((p) => p.category).concat(PS.extraCategories || []))));
  const emptyMsg = el('p', 'projects__empty', PS.emptyCategory || 'Aucun projet pour le moment.');
  emptyMsg.hidden = true;
  list.after(emptyMsg);
  let active = 'Tous';

  const modal = $('#modal');

  /* Visionneuse : toutes les pages (ou images) d'un projet, au choix */
  const viewer = el('div', 'viewer');
  viewer.hidden = true;
  viewer.innerHTML = '<div class="viewer__bar"><button class="viewer__back" type="button">← Retour</button><div class="viewer__head"><span class="viewer__cat"></span><strong class="viewer__title"></strong></div><div class="viewer__tabs" role="tablist"></div><div class="viewer__pager" hidden><span class="viewer__count"></span><button class="viewer__all" type="button">▦ <span class="viewer__all-long">Toutes les pages</span><span class="viewer__all-short">Pages</span></button></div><a class="viewer__open btn btn--primary" target="_blank" rel="noopener">Ouvrir ↗</a></div><div class="viewer__stage"></div><div class="viewer__foot" hidden><button class="viewer__nav" data-d="-1" type="button" aria-label="Page précédente">‹</button><div class="viewer__film"></div><button class="viewer__nav" data-d="1" type="button" aria-label="Page suivante">›</button></div><p class="viewer__note">Si la page ne s\'affiche pas ici, ouvre-la dans un nouvel onglet.</p>';
  modal.append(viewer);
  const vTabs = viewer.querySelector('.viewer__tabs');
  const vStage = viewer.querySelector('.viewer__stage');
  const vOpen = viewer.querySelector('.viewer__open');
  let vItems = [];
  let vIndex = 0;
  let vGrid = false;
  const vPager = viewer.querySelector('.viewer__pager');
  const vCount = viewer.querySelector('.viewer__count');
  const vFoot = viewer.querySelector('.viewer__foot');
  const vFilm = viewer.querySelector('.viewer__film');
  let vInfo = { cat: '', title: '' };
  const showItem = (i) => {
    const it = vItems[i]; if (!it) return;
    vIndex = i; vGrid = false; vPager.classList.remove('is-grid');
    vStage.className = 'viewer__stage' + (it.url ? '' : ' is-image'); vFoot.hidden = !!it.url || vItems.length < 2;
    [...vFilm.children].forEach((t, k) => { t.classList.toggle('is-current', k === i); if (k === i) t.scrollIntoView({ inline: 'center', block: 'nearest' }); });
    [...vTabs.children].forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); if (k === i) b.scrollIntoView({ inline: 'center', block: 'nearest' }); });
    vStage.replaceChildren();
    if (it.url) {
      const f = document.createElement('iframe'); f.src = it.url; f.title = it.label; f.referrerPolicy = 'no-referrer'; vStage.append(f);
      vOpen.href = it.url; vOpen.hidden = false;
    } else {
      const im = document.createElement('img'); im.src = it.img; im.alt = it.label; vStage.append(im); vStage.scrollTop = 0;
      vOpen.hidden = true;
    }
    vCount.textContent = (i + 1) + ' / ' + vItems.length;
    viewer.querySelector('.viewer__note').hidden = !it.url;
  };
  const showGrid = () => {
    vGrid = true; vPager.classList.add('is-grid'); vFoot.hidden = true;
    vStage.className = 'viewer__stage is-grid';
    const wrap = el('div', 'viewer__gridwrap');
    const intro = el('div', 'viewer__intro');
    intro.append(el('span', 'viewer__intro-cat', vInfo.cat), el('h3', 'viewer__intro-title', vInfo.title), el('p', 'viewer__intro-sub', vItems.length + ' pages · touche une page pour l\'ouvrir'));
    const g = el('div', 'viewer__grid');
    vItems.forEach((it, i) => {
      const b = el('button', 'viewer__thumb' + (i === vIndex ? ' is-current' : '')); b.type = 'button'; b.setAttribute('aria-label', it.label);
      b.style.setProperty('--i', String(i));
      const im = document.createElement('img'); im.src = it.img; im.alt = ''; im.loading = 'lazy';
      b.append(im, el('span', 'viewer__thumbnum', String(i + 1)));
      b.addEventListener('click', () => showItem(i)); g.append(b);
    });
    wrap.append(intro, g);
    vStage.replaceChildren(wrap); vStage.scrollTop = 0;
    vCount.textContent = vItems.length + ' pages'; vOpen.hidden = true;
    viewer.querySelector('.viewer__note').hidden = true;
  };
  viewer.querySelector('.viewer__all').addEventListener('click', showGrid);
  const stepItem = (d) => showItem(Math.min(vItems.length - 1, Math.max(0, vIndex + d)));
  vFoot.addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) stepItem(Number(b.dataset.d)); });
  document.addEventListener('keydown', (e) => {
    if (viewer.hidden || vGrid) return;
    if (e.key === 'ArrowRight') stepItem(1); else if (e.key === 'ArrowLeft') stepItem(-1);
  });
  let touchX = null;
  vStage.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  vStage.addEventListener('touchend', (e) => {
    if (touchX === null || vGrid || !vItems[vIndex] || vItems[vIndex].url) return;
    const dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 60) stepItem(dx < 0 ? 1 : -1);
  }, { passive: true });
  const openViewer = (items, start, info) => {
    vItems = items; vTabs.replaceChildren(); vFilm.replaceChildren();
    vInfo = info || { cat: '', title: '' };
    viewer.querySelector('.viewer__cat').textContent = vInfo.cat; viewer.querySelector('.viewer__title').textContent = vInfo.title;
    const isImg = !items[0].url;
    vPager.hidden = !isImg; vTabs.hidden = isImg;
    if (!isImg) items.forEach((it, i) => {
      const b = el('button', 'viewer__tab', it.label); b.type = 'button'; b.setAttribute('role', 'tab');
      b.addEventListener('click', () => showItem(i)); vTabs.append(b);
    });
    else items.forEach((it, i) => {
      const t = el('button', 'viewer__film-item'); t.type = 'button'; t.setAttribute('aria-label', 'Page ' + (i + 1));
      const im = document.createElement('img'); im.src = it.img; im.alt = ''; t.append(im);
      t.addEventListener('click', () => showItem(i)); vFilm.append(t);
    });
    modal.classList.add('is-viewing');
    viewer.hidden = false; vIndex = start || 0;
    if (isImg && items.length > 1) showGrid(); else showItem(vIndex);
  };
  const closeViewer = () => { viewer.hidden = true; modal.classList.remove('is-viewing'); vStage.replaceChildren(); };
  viewer.querySelector('.viewer__back').addEventListener('click', closeViewer);
  modal.addEventListener('close', closeViewer);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !viewer.hidden) { e.preventDefault(); closeViewer(); } });

  const openProject = (p) => {
    modal.style.setProperty('--ph', p.pageRatio || 0.5625);
    modal.classList.toggle('is-portrait', (p.pageRatio || 0) > 1);
    const items = (p.pages || []).filter((x) => x && x.url).slice(0, 8).length
      ? (p.pages || []).filter((x) => x && x.url)
      : (p.gallery || []).filter(Boolean).map((g, i) => ({ label: 'Page ' + (i + 1), img: g }));
    const openLive = (i) => { const a = document.createElement('a'); a.href = p.galleryLinks[i]; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); };
    const makeVideo = () => {
      const wrap = el('div', 'mvideo');
      const v = document.createElement('video');
      v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.src = p.video;
      if (p.cover || p.image) v.poster = p.cover || p.image;
      v.setAttribute('aria-label', p.title);
      const play = el('button', 'mvideo__play');
      play.type = 'button'; play.setAttribute('aria-label', PS.playLabel || 'Lire la vidéo');
      play.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
      play.addEventListener('click', () => { v.play(); });
      v.addEventListener('play', () => { play.hidden = true; });
      v.addEventListener('pause', () => { if (v.currentTime === 0 || v.ended) play.hidden = false; });
      v.addEventListener('ended', () => { play.hidden = false; });
      wrap.append(v, play);
      wrap.stopVideo = () => { v.pause(); try { v.currentTime = 0; } catch (e) {} play.hidden = false; };
      return wrap;
    };
    const fan = p.video ? makeVideo() : makeFan(p, (p.galleryLinks && p.galleryLinks.length)
      ? openLive // un clic sur la page du centre ouvre la vraie page du site
      : (items.length ? (i) => openViewer(items, i, { cat: p.category, title: p.title }) : null));
    $('#modal-cover').replaceChildren(fan);
    $('#modal-cat').textContent = p.category;
    $('#modal-title').textContent = p.title;
    $('#modal-summary').textContent = p.summary;
    renderFacts($('#modal-facts'), [
      { label: 'Rôle', value: p.role },
      { label: 'Livrables', value: (p.deliverables || []).join(', ') },
      { label: 'Année', value: p.year }
    ]);
    // Livrables : pastilles lisibles (au lieu d'une longue ligne de texte)
    [...$('#modal-facts').querySelectorAll('.facts__row')].forEach((row) => {
      const dt = row.querySelector('dt'), dd = row.querySelector('dd');
      if (dt && dd && dt.textContent === 'Livrables' && (p.deliverables || []).length) {
        dd.replaceChildren(...p.deliverables.map((x) => el('span', 'deliv', x))); dd.classList.add('chips');
      }
    });
    const link = $('#modal-link');
    link.hidden = !p.link;
    if (p.link) link.href = p.link;
    lockScroll();
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    if (fan.fitShots) {
      fan.fitShots(); fan.centerMain(); requestAnimationFrame(() => { fan.fitShots(); fan.centerMain(); });
      if (fan.nudge) fan.nudge();
      window.addEventListener('resize', () => fan.fitShots());
    }
  };
  // Bloque le défilement de la page derrière la fenêtre (téléphone compris)
  let lockedY = null;
  const lockScroll = () => {
    if (lockedY !== null) return;
    lockedY = window.scrollY;
    const b = document.body.style;
    b.position = 'fixed'; b.top = `-${lockedY}px`; b.left = '0'; b.right = '0'; b.width = '100%';
  };
  const unlockScroll = () => {
    if (lockedY === null) return;
    const b = document.body.style;
    b.position = ''; b.top = ''; b.left = ''; b.right = ''; b.width = '';
    window.scrollTo({ top: lockedY, behavior: 'instant' });
    lockedY = null;
  };
  modal.addEventListener('close', () => { unlockScroll(); const w = modal.querySelector('.mvideo'); if (w && w.stopVideo) w.stopVideo(); });
  $('#modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });

  const tiles = D.projects.map((p) => {
    const li = el('li');
    const btn = el('button', 'project');
    btn.type = 'button';
    btn.append(makeCover(p, false), el('span', 'project__title', p.title), el('span', 'project__cat', p.category));
    btn.addEventListener('click', () => openProject(p));
    li.append(btn);
    list.append(li);
    return { p, li };
  });

  const chips = categories.map((c) => {
    const b = el('button', 'chip', c);
    b.type = 'button';
    b.addEventListener('click', () => { active = c; applyFilter(); });
    filters.append(b);
    return { c, b };
  });

  function applyFilter() {
    let n = 0;
    tiles.forEach(({ p, li }) => {
      const show = active === 'Tous' || p.category === active;
      li.hidden = !show;
      if (show) n += 1;
    });
    chips.forEach(({ c, b }) => b.setAttribute('aria-pressed', String(c === active)));
    count.textContent = n + (n > 1 ? ' projets' : ' projet');
    emptyMsg.hidden = n > 0;
  }
  applyFilter();

  /* Parcours */
  const timeline = $('#timeline');
  if (timeline) D.timeline.forEach((t) => {
    const li = el('li', 'timeline__item');
    if (t.period) li.append(el('p', 'timeline__period', t.period));
    li.append(el('h3', 'timeline__title', t.title));
    if (t.place) li.append(el('p', 'timeline__place', t.place));
    if (t.text) li.append(el('p', 'timeline__text', t.text));
    timeline.append(li);
  });

  /* Contact */
  const email = D.contact.email;
  const address = $('#contact-address');
  address.textContent = email;
  const phone = $('#contact-phone');
  const call = $('#contact-call');
  if (D.contact.phone) {
    const tel = 'tel:' + (D.contact.phoneIntl || D.contact.phone.replace(/\s/g, ''));
    phone.textContent = D.contact.phone;
    phone.href = tel;
    call.href = tel;
  } else {
    phone.parentElement.hidden = true;
    call.hidden = true;
  }
  const mailBtn = $('#contact-mail');
  mailBtn.href = 'mailto:' + email;
  const copyBtn = $('#contact-copy');
  let copyTimer;
  copyBtn.addEventListener('click', async () => {
    let msg;
    try {
      await navigator.clipboard.writeText(email);
      msg = 'Adresse copiée';
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents(address);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      msg = 'Adresse sélectionnée';
    }
    copyBtn.textContent = msg;
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { copyBtn.textContent = 'Copier l\'adresse'; }, 2200);
  });
  /* Réseaux : icônes rondes dans le contact, et dans l'en-tête (grand écran) pour ceux marqués header.
     Logo si le fichier existe dans assets/social/, sinon pastille avec les initiales. */
  const links = $('#contact-links');
  const headerSocial = $('#header-social');
  D.contact.links.filter((l) => l.url).forEach((l) => {
    const make = (cls) => {
      const a = el('a', cls, l.abbr || l.label.slice(0, 2));
      a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', l.label); a.title = l.label;
      return a;
    };
    const items = [make('social-btn social-btn--text')];
    links.append(items[0]);
    if (l.header) { const h = make('icon-btn icon-btn--text'); headerSocial.append(h); items.push(h); }
    if (!l.icon) return;
    const probe = new Image();
    probe.onload = () => {
      items.forEach((a) => {
        const i = document.createElement('img'); i.className = 'social__ico'; i.src = l.icon; i.alt = '';
        a.classList.remove('social-btn--text', 'icon-btn--text');
        a.replaceChildren(i);
      });
    };
    probe.src = l.icon;
  });
  links.hidden = links.children.length === 0;
  /* Pied de page (ordinateur) : mêmes réseaux et coordonnées */
  const fSocial = $('#footer-social');
  if (fSocial) {
    D.contact.links.filter((l) => l.url).forEach((l) => {
      const a = el('a', 'social-btn social-btn--text', l.abbr || l.label.slice(0, 2));
      a.href = l.url; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', l.label); a.title = l.label;
      fSocial.append(a);
      if (!l.icon) return;
      const pr = new Image();
      pr.onload = () => { const i = document.createElement('img'); i.className = 'social__ico'; i.src = l.icon; i.alt = ''; a.classList.remove('social-btn--text'); a.replaceChildren(i); };
      pr.src = l.icon;
    });
    $('#footer-mail').href = 'mailto:' + email; $('#footer-mail-text').textContent = email;
    if (D.contact.phone) { $('#footer-tel').href = 'tel:' + (D.contact.phoneIntl || D.contact.phone.replace(/\s/g, '')); $('#footer-tel-text').textContent = D.contact.phone; }
    else $('#footer-tel').hidden = true;
  }

  /* Petite étiquette numérotée au-dessus de chaque section */
  $$('[data-eyebrow]').forEach((node) => {
    const e = D.sections[node.dataset.eyebrow] && D.sections[node.dataset.eyebrow].eyebrow;
    if (!e) { node.remove(); return; }
    node.append(el('span', 'eyebrow__num', e.num), el('span', 'eyebrow__label', e.label));
  });

  $('#year').textContent = String(new Date().getFullYear());

  /* Lien actif dans la navigation */
  const navLinks = $$('#nav a');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('section[id]').forEach((s) => io.observe(s));
  }

  /* Mouvement : apparition des éléments au défilement + léger effet de profondeur sur la photo d'accueil */
  const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm && 'IntersectionObserver' in window) {
    const SEL = '.eyebrow, .section__title, .section__intro, .about__card, .about__text .prose p, .about__text .facts__row, .about__actions, .skills__group, .skills__list li, .tools-block__title, .filters, .projects > li, .timeline__item, .contact__title, .contact__text, .contact__label, .contact__line, .contact__actions, .contact__links > *';
    const rv = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting && en.boundingClientRect.bottom >= 0) return;
        en.target.classList.add('is-in');
        rv.unobserve(en.target);
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -2% 0px' });
    const watch = (node, i) => {
      if (node.classList.contains('rv')) return;
      node.style.setProperty('--rv', String(Math.min(i, 6)));
      node.classList.add('rv');
      rv.observe(node);
    };
    const sweep = (scope) => {
      scope.querySelectorAll(SEL).forEach((node) => {
        const sibs = node.parentElement ? [...node.parentElement.children].filter((c) => c.matches(SEL)) : [node];
        watch(node, Math.max(0, sibs.indexOf(node)));
      });
    };
    root.classList.add('has-reveal');
    sweep(document.querySelector('main') || document);
    const grid = $('#projects');
    if (grid) new MutationObserver(() => sweep(grid)).observe(grid, { childList: true });

    /* Profondeur : l'orbe jaune et la photo bougent doucement avec le doigt ou la souris */
    const stage = $('.stage');
    if (stage) {
      let raf = 0;
      const move = (x, y) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = stage.getBoundingClientRect();
          stage.style.setProperty('--px', ((x - r.left) / r.width - 0.5).toFixed(3));
          stage.style.setProperty('--py', ((y - r.top) / r.height - 0.5).toFixed(3));
        });
      };
      stage.addEventListener('pointermove', (e) => move(e.clientX, e.clientY));
      stage.addEventListener('pointerleave', () => { stage.style.setProperty('--px', 0); stage.style.setProperty('--py', 0); });
    }
  }

  /* Plus de vie : barre de progression, étincelles autour du portrait, parallaxe au défilement, lueur et inclinaison à la souris */
  if (!calm) {
    const mk = (cls) => { const n = document.createElement('div'); n.className = cls; n.setAttribute('aria-hidden', 'true'); document.body.appendChild(n); return n; };
    const bar = mk('progress');

    const portrait = $('.portrait');
    if (portrait) {
      const SPARKS = [
        ['dot', -9, 18, 14, 5.5, 0], ['ring', 98, 10, 26, 8, 1.2], ['plus', -14, 58, 22, 7, 0.6], ['dot', 104, 52, 10, 6.5, 2],
        ['ring', 6, -4, 18, 9, 0.3], ['plus', 90, 90, 20, 7.5, 1.6], ['dot', 18, 96, 12, 5, 0.9], ['dot', 50, -7, 9, 6, 2.4]
      ];
      SPARKS.forEach(([k, x, y, sz, d, dl]) => {
        const sp = document.createElement('span');
        sp.className = 'spark spark--' + k;
        sp.setAttribute('aria-hidden', 'true');
        sp.style.cssText = `left:${x}%;top:${y}%;--sz:${sz}px;--d:${d}s;--dl:${dl}s`;
        portrait.appendChild(sp);
      });
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        root.style.setProperty('--sy', String(Math.min(y, 1000)));
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (window.matchMedia('(pointer: fine)').matches) {
      const glow = mk('glow');
      let gx = -400, gy = -400, tx = -400, ty = -400;
      window.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; glow.classList.add('on'); }, { passive: true });
      document.addEventListener('pointerleave', () => glow.classList.remove('on'));
      const loop = () => {
        gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
        glow.style.transform = `translate(${gx - 190}px, ${gy - 190}px)`;
        requestAnimationFrame(loop);
      };
      loop();

      /* Inclinaison 3D des cartes projets et de la photo « à propos » */
      const tilt = (el, e, max) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', (x * max).toFixed(2) + 'deg');
        el.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
      };
      const untilt = (el) => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); };
      const list2 = $('#projects');
      if (list2) {
        list2.addEventListener('pointermove', (e) => { const c = e.target.closest('.project .cover'); if (c) tilt(c, e, 9); });
        list2.addEventListener('pointerout', (e) => { const c = e.target.closest && e.target.closest('.project .cover'); if (c && !c.contains(e.relatedTarget)) untilt(c); });
      }
      const card = $('.about__card');
      if (card) {
        card.addEventListener('pointermove', (e) => tilt(card, e, 7));
        card.addEventListener('pointerleave', () => untilt(card));
      }
    }
  }

  /* Arrivée du titre : une seule séquence, déclenchée quand les polices sont prêtes */
  const ready = () => setTimeout(() => root.classList.add('is-ready'), 80);
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(ready);
  } else {
    ready();
  }
})();
