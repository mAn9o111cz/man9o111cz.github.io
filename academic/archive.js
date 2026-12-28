/* Shared navigation and automatically generated article table of contents. */
(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pending = null;
  document.querySelectorAll('a.science-press').forEach(link => {
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
          event.metaKey || event.shiftKey || event.altKey ||
          (link.target && link.target !== '_self') ||
          link.hasAttribute('download') || reducedMotion.matches) return;
      event.preventDefault();
      if (pending) return;
      link.classList.add('science-pressing');
      let done = false;
      const navigate = () => {
        if (done) return;
        done = true;
        clearTimeout(pending);
        window.location.assign(link.href);
      };
      link.addEventListener('animationend', navigate, { once: true });
      pending = window.setTimeout(navigate, 380);
    });
  });
  // Clear animation state when returning using the browser's Back button.
  window.addEventListener('pageshow', () => {
    if (pending) clearTimeout(pending);
    pending = null;
    document.querySelectorAll('.science-pressing').forEach(el => el.classList.remove('science-pressing'));
  });

  const toc = document.querySelector('[data-science-toc]');
  const article = document.querySelector('[data-science-content]');
  if (!toc || !article) return;
  const headings = Array.from(article.querySelectorAll('h2[id], h3[id]'));
  if (!headings.length) { toc.closest('aside').hidden = true; return; }
  toc.replaceChildren(...headings.map(heading => {
    const li = document.createElement('li');
    if (heading.tagName === 'H3') li.className = 'science-toc-sub';
    const a = document.createElement('a');
    a.href = '#' + encodeURIComponent(heading.id);
    a.textContent = heading.textContent.trim();
    li.appendChild(a);
    return li;
  }));
  const updateCurrent = () => {
    const hash = window.location.hash;
    toc.querySelectorAll('a').forEach(a => {
      if (a.hash === hash) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  };
  updateCurrent();
  window.addEventListener('hashchange', updateCurrent);
})();
