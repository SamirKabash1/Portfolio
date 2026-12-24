const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// scroll reveal
if (!calm) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.1 });
  document.querySelectorAll('.card, h2').forEach(el => { el.classList.add('reveal'); io.observe(el); });
}
// highlight current section in the menu
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) document.querySelectorAll('nav a').forEach(a =>
    a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section').forEach(s => spy.observe(s));
// animated network background
const c = document.getElementById('net'), x = c.getContext('2d');
let dots = [];
function size() {
  c.width = c.offsetWidth; c.height = c.offsetHeight;
  dots = Array.from({ length: Math.min(70, c.width / 18) }, () => ({
    x: Math.random() * c.width, y: Math.random() * c.height,
    vx: Math.random() * 0.4 - 0.2, vy: Math.random() * 0.4 - 0.2 }));
}
function draw() {
  x.clearRect(0, 0, c.width, c.height);
  dots.forEach((a, i) => {
    if (!calm) { a.x += a.vx; a.y += a.vy; }
    if (a.x < 0 || a.x > c.width) a.vx *= -1;
    if (a.y < 0 || a.y > c.height) a.vy *= -1;
    x.fillStyle = '#2dd4bf88'; x.fillRect(a.x, a.y, 2, 2);
    dots.slice(i + 1).forEach(b => {
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 120) {
        x.strokeStyle = `rgba(45,212,191,${0.2 * (1 - d / 120)})`;
        x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
      }
    });
  });
  if (!calm) requestAnimationFrame(draw);
}
addEventListener('resize', () => { size(); if (calm) draw(); });
size(); draw();

// light / dark button
document.getElementById('theme').addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
});
