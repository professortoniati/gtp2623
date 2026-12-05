// Neve animada limitada à área HERO
(() => {
  const canvas = document.getElementById('snowCanvas');
  const hero = document.querySelector('.hero');
  if (!canvas || !hero) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, flakes = [], animationId;

  function resize() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const amount = Math.min(125, Math.max(45, Math.floor(width / 9)));
    flakes = Array.from({ length: amount }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      radius: Math.random() * 2.2 + .5,
      speed: Math.random() * 1.15 + .35,
      drift: (Math.random() - .5) * .55,
      opacity: Math.random() * .65 + .2,
      phase: Math.random() * Math.PI * 2
    }));
    draw(true);
  }

  function draw(staticFrame = false) {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(205, 244, 255, ${f.opacity})`;
      ctx.shadowBlur = f.radius > 1.7 ? 9 : 3;
      ctx.shadowColor = 'rgba(130, 225, 255, .8)';
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fill();
      if (!staticFrame && !reduceMotion) {
        f.y += f.speed;
        f.x += f.drift + Math.sin(f.phase += .012) * .25;
        if (f.y > height + 5) { f.y = -5; f.x = Math.random() * width; }
        if (f.x < -5) f.x = width + 5;
        if (f.x > width + 5) f.x = -5;
      }
    }
    ctx.shadowBlur = 0;
    if (!staticFrame && !reduceMotion) animationId = requestAnimationFrame(() => draw(false));
  }

  const observer = new ResizeObserver(resize);
  observer.observe(hero);
  resize();
  if (reduceMotion) draw(true);
  window.addEventListener('pagehide', () => cancelAnimationFrame(animationId));
})();

// Menu responsivo
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  if (menuToggle) menuToggle.textContent = '☰';
}));

// Ano automático no rodapé
document.getElementById('year').textContent = new Date().getFullYear();
