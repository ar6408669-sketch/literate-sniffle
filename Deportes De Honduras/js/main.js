/* ── main.js ─────────────────────────────────────── */

// Cursor personalizado
const cur  = document.getElementById('cur');
const ring = document.getElementById('ring');
if (cur && ring) {
  document.addEventListener('mousemove', e => {
    cur.style.left = e.clientX + 'px';
    cur.style.top  = e.clientY + 'px';
    setTimeout(() => { ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px'; }, 90);
  });
}

// Navbar scroll
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 60);
  document.getElementById('scrollTop')?.classList.toggle('show', window.scrollY > 400);
});

// Scroll top
document.getElementById('scrollTop')?.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

// Reveal on scroll
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('on');
    e.target.querySelectorAll('.prog-fill').forEach(b => b.style.width = b.dataset.w);
    e.target.querySelectorAll('[data-count]').forEach(el => {
      const t = +el.dataset.count, sfx = el.dataset.sfx || '';
      let c = 0;
      const step = t / 50;
      const id = setInterval(() => {
        c = Math.min(c + step, t);
        el.textContent = (t > 100 ? Math.round(c).toLocaleString() : Math.round(c)) + sfx;
        if (c >= t) clearInterval(id);
      }, 26);
    });
  });
}, { threshold: .14 });

document.querySelectorAll('.rv,.rvl,.rvr').forEach(el => obs.observe(el));

// Smooth internal links
document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href'))?.scrollIntoView({ behavior:'smooth', block:'start' });
  })
);

// Active nav link (marca la página actual)
const page = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link[data-page]').forEach(l => {
  if (l.dataset.page === page) l.classList.add('active-page');
});
