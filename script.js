/* LOCAL.WEB · Animación de entrada al hacer scroll (staggered fade-up)
   Sin librerías: IntersectionObserver + clases .revelar / .visible        */
(function () {
  var elementos = document.querySelectorAll('.revelar');

  var respetaMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!('IntersectionObserver' in window) || respetaMovimiento) {
    elementos.forEach(function (el) { el.classList.add('visible'); });
    return;
  }

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  elementos.forEach(function (el) { observador.observe(el); });
})();
