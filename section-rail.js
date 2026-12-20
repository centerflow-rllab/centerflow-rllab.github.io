// Shared chapter index. Positions are equally spaced even for very long galleries.
(() => {
  const rail = document.getElementById('section-rail');
  if (!rail || rail.children.length) return;

  const header = document.querySelector('.site-nav');
  const labels = {
    top: 'Overview',
    'cinema-wall': 'Audio & video',
    robotics: 'Robotics',
    'dmd-wall': 'Few-step images',
    'mr-gallery': 'Multi-reward',
    elucidation: 'Diagnosis',
    theory: 'Method',
    codesign: 'Systems',
    benchmarks: 'Benchmarks',
    citation: 'BibTeX'
  };
  const sections = [...document.querySelectorAll('body > header[id], body > section[id]')]
    .filter(section => labels[section.id]);
  if (!sections.length) return;
  const stops = sections.map(section => {
    const link = document.createElement('a');
    const name = document.createElement('span');
    name.textContent = labels[section.id];
    link.href = '#' + section.id;
    link.draggable = false;
    link.append(name);
    rail.append(link);
    return link;
  });
  const sun = document.createElement('span');
  sun.className = 'sun';
  sun.setAttribute('aria-hidden', 'true');
  rail.append(sun);

  const dark = [...document.querySelectorAll('[data-rail-dark]')];
  const headerLinks = [...header.querySelectorAll('a[href^="#"]')];
  const last = stops.length - 1;
  const compact = matchMedia('(width < 1280px)');
  let active = -1, frame = 0, drag, settleTimer, skipClick = false;
  const expanded = () => rail.classList.contains('expanded');
  const expand = open => {
    rail.classList.toggle('expanded', open);
    schedule();
  };
  const inset = () => header.getBoundingClientRect().bottom + 5;
  const clamp = value => Math.min(last, Math.max(0, value));

  function paint() {
    frame = 0;
    const track = rail.getBoundingClientRect();
    const line = inset() + 18;
    const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const reached = sections.findLastIndex(el => el.getBoundingClientRect().top <= line);
    const index = drag?.moving ? drag.index : atEnd ? last : Math.max(0, reached);
    if (index !== active) {
      active = index;
      stops.forEach((link, i) => {
        link.tabIndex = i === index ? 0 : -1;
        if (i === index) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      // Some sections share a link in the shorter horizontal navigation.
      const selected = headerLinks.findLast(link =>
        sections.findIndex(el => el.id === link.hash.slice(1)) <= index);
      for (const link of headerLinks) {
        if (link === selected) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }
    if (!track.height) return;
    const pitch = track.height / stops.length;
    const pos = drag?.moving ? drag.position : index;
    sun.style.top = (100 * (pos + .5) / stops.length) + '%';

    // A single rail can span the white margin and the dark cinema at once.
    const bands = dark.map(section => section.getBoundingClientRect());
    const isDark = i => {
      const y = track.top + pitch * (i + .5);
      return bands.some(band => band.top <= y && y < band.bottom);
    };
    const veil = compact.matches && (expanded() || drag?.moving || rail.matches(':has(:focus-visible)'));
    rail.classList.toggle('dark-edge', veil && isDark(last / 2));
    stops.forEach((link, i) => link.classList.toggle('night', isDark(i)));
    sun.classList.toggle('night', isDark(veil ? last / 2 : pos));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function jump(i) {
    const top = i ? sections[i].getBoundingClientRect().top + scrollY - inset() : 0;
    window.scrollTo({top, behavior: 'instant'});
    schedule();
  }
  function visit(i) {
    const hash = stops[i].hash;
    if (location.hash !== hash) history.pushState(null, '', hash);
    jump(i);
  }

  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  const sizes = new ResizeObserver(schedule);
  for (const el of [document.body, header, rail, ...sections, ...dark]) sizes.observe(el);
  paint();

  rail.addEventListener('pointerenter', e => {
    if (e.pointerType === 'mouse') expand(true);
  });
  rail.addEventListener('pointerleave', e => {
    if (!drag && e.pointerType === 'mouse') expand(false);
  });
  rail.addEventListener('focusin', schedule);
  rail.addEventListener('focusout', schedule);
  document.addEventListener('pointerdown', e => {
    if (!rail.contains(e.target) && expanded()) expand(false);
  }, {passive: true});

  const modified = e => e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;
  rail.addEventListener('keydown', e => {
    const i = stops.indexOf(e.target);
    if (i < 0 || modified(e)) return;
    const next = {ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: last}[e.key];
    if (next != null) {
      e.preventDefault();
      stops[clamp(next)].focus({preventScroll: true});
    } else if (e.key === ' ') {
      e.preventDefault();
      visit(i);
    }
  });
  rail.addEventListener('click', e => {
    const link = e.target.closest('a');
    if (!link || modified(e)) return;
    e.preventDefault();
    if (!e.detail || !skipClick) visit(stops.indexOf(link));
    skipClick = false;
  });

  rail.addEventListener('pointerdown', e => {
    const link = e.target.closest('a');
    if (!link || drag || !e.isPrimary || e.button !== 0 || modified(e)) return;
    const touch = e.pointerType !== 'mouse';
    skipClick = touch && compact.matches && !expanded();
    clearTimeout(settleTimer);
    rail.classList.remove('settling');
    drag = {id: e.pointerId, y: e.clientY, touch, origin: scrollY, index: active, moving: false};
    link.setPointerCapture(e.pointerId);
    expand(true);
  });
  rail.addEventListener('pointermove', e => {
    if (drag?.id !== e.pointerId) return;
    if (!drag.moving && Math.abs(e.clientY - drag.y) < 4) return;
    if (!drag.moving) {
      drag.moving = true;
      if (rail.contains(document.activeElement)) document.activeElement.blur();
      rail.classList.add('dragging');
    }
    const track = rail.getBoundingClientRect();
    drag.position = clamp((e.clientY - track.top) * stops.length / track.height - .5);
    const index = Math.round(drag.position);
    if (drag.index !== index) {
      drag.index = index;
      jump(index);
    }
    schedule();
  });
  function finish(commit) {
    if (!drag) return;
    const {touch, moving, index, origin} = drag;
    drag = null;
    if (moving) {
      skipClick = true;
      rail.classList.remove('dragging');
      // Seed a single history entry with the pre-drag position before the next paint.
      window.scrollTo({top: origin, behavior: 'instant'});
      if (commit) {
        visit(index);
        if (!touch) stops[index].focus({preventScroll: true});
        rail.classList.add('settling');
        settleTimer = setTimeout(() => rail.classList.remove('settling'), 480);
      }
    }
    if (!commit || (touch && (moving || !skipClick)) || (!touch && !rail.matches(':hover'))) {
      expand(false);
    }
    schedule();
  }
  rail.addEventListener('pointerup', e => { if (drag?.id === e.pointerId) finish(true); });
  for (const type of ['pointercancel', 'lostpointercapture']) {
    rail.addEventListener(type, e => { if (drag?.id === e.pointerId) finish(false); });
  }
  window.addEventListener('blur', () => { finish(false); expand(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (drag) finish(false);
    expand(false);
    if (rail.contains(document.activeElement)) document.activeElement.blur();
  });
})();
