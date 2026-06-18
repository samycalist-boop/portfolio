// Année du footer
document.getElementById('year').textContent = new Date().getFullYear();

// Apparition au scroll (léger, une seule observation par section)
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  }
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Bouton "retour en haut" : visible après 400px de scroll
const backToTop = document.getElementById('back-to-top');
const toggleBackToTop = () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
};
toggleBackToTop();
window.addEventListener('scroll', toggleBackToTop, { passive: true });
