const toggleBtn = document.getElementById('btn-toggle');
const portalBtn = document.getElementById('btn-portal');
const portalHeroBtn = document.getElementById('btn-portal-hero');
const portalStateEl = document.getElementById('portal-state');

function toggleWorld() {
  document.body.classList.toggle('invertido');
  const invertido = document.body.classList.contains('invertido');

  portalStateEl.textContent = invertido ? 'Mundo Invertido' : 'Mundo Normal';
  toggleBtn.textContent = invertido ? 'Voltar ao Mundo Normal' : 'Entrar no Mundo Invertido';
}

toggleBtn.addEventListener('click', toggleWorld);
portalBtn.addEventListener('click', toggleWorld);
portalHeroBtn.addEventListener('click', toggleWorld);

// Pequeno efeito de "pulsar" no portal quando alterna
portalBtn.addEventListener('click', () => {
  const ring = document.querySelector('.portal-ring');
  ring.classList.add('pulse');
  setTimeout(() => ring.classList.remove('pulse'), 500);
});

// Animação leve na orb do hero
const heroOrb = document.querySelector('.hero-orb');
let angle = 0;
function animateOrb() {
  angle += 0.01;
  const x = Math.sin(angle) * 6;
  const y = Math.cos(angle * 0.7) * 4;
  heroOrb.style.transform = `translate(${x}px, ${y}px)`;
  requestAnimationFrame(animateOrb);
}
animateOrb();
