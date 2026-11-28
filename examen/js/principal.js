/* =========================================================
   EXAMEN ONE PAGE · Primera Comunión 2027 — JavaScript propio
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  const barra = document.getElementById('barra');
  const subir = document.getElementById('subir');
  const anillo = subir.querySelector('.progreso');
  const largoAnillo = 2 * Math.PI * 23; // circunferencia del círculo (r = 23)

  /* 1. Menú sólido al bajar + botón ScrollTop con anillo de progreso */
  const alDesplazar = () => {
    const y = window.scrollY;
    barra.classList.toggle('solida', y > 60);
    subir.classList.toggle('visible', y > 400);

    const total = document.documentElement.scrollHeight - window.innerHeight;
    const avance = total > 0 ? y / total : 0;
    anillo.style.strokeDashoffset = largoAnillo * (1 - avance);
  };
  window.addEventListener('scroll', alDesplazar, { passive: true });
  alDesplazar();

  /* 2. Hamburguesa animada (se convierte en X) y cierre del panel al elegir una sección */
  const panel = document.getElementById('panel-menu');
  const hamburguesa = document.querySelector('.hamburguesa');
  panel.addEventListener('show.bs.offcanvas', () => hamburguesa.classList.add('abierta'));
  panel.addEventListener('hide.bs.offcanvas', () => hamburguesa.classList.remove('abierta'));

  panel.querySelectorAll('a.nav-link[href^="#"]:not(.dropdown-toggle)').forEach(enlace => {
    enlace.addEventListener('click', () => {
      const instancia = bootstrap.Offcanvas.getInstance(panel);
      if (instancia) instancia.hide();
    });
  });

  /* 3. Animación de elementos al aparecer en pantalla */
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visto');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.revelar').forEach(el => observador.observe(el));

  /* 4. Contadores animados de la sección Nosotros */
  const animarContador = (el) => {
    const meta = parseInt(el.dataset.meta, 10);
    const duracion = 1800;
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min((ahora - inicio) / duracion, 1);
      el.textContent = Math.round(meta * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
  const obsContadores = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        animarContador(entrada.target);
        obsContadores.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.contador').forEach(el => obsContadores.observe(el));
});
