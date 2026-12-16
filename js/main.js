const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seen = (() => { try { return sessionStorage.getItem('seen'); } catch (e) { return null; } })();

const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  const getTheme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const updateThemeButton = () => {
    const isDark = getTheme() === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  };

  updateThemeButton();
  themeToggle.addEventListener('click', () => {
    const theme = getTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    updateThemeButton();
    try { localStorage.setItem('theme', theme); } catch (e) { console.warn('No se pudo guardar la preferencia de tema.', e); }
  });
}

// Divide los titulares en letras para animarlos
document.querySelectorAll('[data-split]').forEach(el => {
  const text = el.textContent.trim();
  const highlight = el.dataset.highlight;
  const highlightStart = highlight ? text.indexOf(highlight) : -1;
  const highlightEnd = highlightStart + (highlight ? highlight.length : 0);
  el.setAttribute('aria-label', text);
  el.textContent = '';
  let i = 0;
  let offset = 0;
  let highlightOrder = 0;
  text.split(' ').forEach((word, wi, all) => {
    const wordStart = text.indexOf(word, offset);
    const wordEnd = wordStart + word.length;
    const w = document.createElement('span');
    w.className = 'w';
    if (highlightStart >= 0 && wordStart >= highlightStart && wordEnd <= highlightEnd) {
      w.classList.add('highlight-word');
      w.style.setProperty('--highlight-delay', `${highlightOrder++ * 100}ms`);
      if (wordEnd === highlightEnd) w.classList.add('highlight-word-last');
    }
    w.setAttribute('aria-hidden', 'true');
    [...word].forEach(ch => {
      const c = document.createElement('span');
      c.className = 'c';
      c.textContent = ch;
      c.style.transitionDelay = `${i++ * 40}ms`;
      w.append(c);
    });
    el.append(w);
    if (wi < all.length - 1) el.append(' ');
    offset = wordEnd + 1;
  });
  if (i > 0) el.style.setProperty('--split-duration', `${(i - 1) * 40 + 1200}ms`);
});

// Activa las animaciones cuando cada elemento entra en pantalla
const observe = () => {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.25 });
  document.querySelectorAll('[data-split]:not(.lt), .row, .cv-block, .fade').forEach(el => io.observe(el));
};

// Pantalla de carga (solo la primera vez por sesión)
const loader = document.querySelector('.loader');
const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

ready.then(() => {
  if (!loader || seen || reduce) { if (loader) loader.remove(); observe(); return; }
  const root = document.documentElement;
  const title = loader.querySelector('.lt');
  const count = loader.querySelector('.count');
  const bar = loader.querySelector('.bar');
  root.classList.add('loading');
  requestAnimationFrame(() => title.classList.add('in'));

  const dur = 2000, t0 = performance.now();
  const tick = now => {
    const p = Math.min((now - t0) / dur, 1);
    const v = 1 - Math.pow(1 - p, 3);
    count.textContent = String(Math.round(v * 100)).padStart(3, '0');
    bar.style.transform = `scaleX(${v})`;
    if (p < 1) return requestAnimationFrame(tick);
    setTimeout(() => {
      loader.classList.add('done');
      setTimeout(observe, 500);
      setTimeout(() => { loader.remove(); root.classList.remove('loading'); }, 1200);
      try { sessionStorage.setItem('seen', '1'); } catch (e) {}
    }, 300);
  };
  requestAnimationFrame(tick);
});
