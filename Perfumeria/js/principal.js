/* =========================================================
   ESSENZA PERFUMERÍA — Interactividad del sitio
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  /* 1. Menú: cambia a fondo sólido al bajar */
  const menu = document.getElementById('menu');
  const subir = document.getElementById('subir');
  const alDesplazar = () => {
    const y = window.scrollY;
    menu.classList.toggle('solido', y > 60);
    subir.classList.toggle('visible', y > 450);
  };
  window.addEventListener('scroll', alDesplazar, { passive: true });
  alDesplazar();

  /* 2. Hamburguesa: las tres líneas se convierten en X */
  const navegacion = document.getElementById('navegacion');
  const toggler = document.querySelector('.menu-toggler');
  navegacion.addEventListener('show.bs.collapse', () => {
    toggler.classList.add('abierto');
    menu.classList.add('solido');
  });
  navegacion.addEventListener('hide.bs.collapse', () => {
    toggler.classList.remove('abierto');
    alDesplazar();
  });

  /* 3. ScrollTop: subir suavemente */
  subir.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* 4. Animaciones al aparecer en pantalla */
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('[data-anim]').forEach((el) => observador.observe(el));

  /* 5. Contadores animados (página Nosotros) */
  const contar = (el) => {
    const meta = Number(el.dataset.contar);
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min((ahora - inicio) / 1600, 1);
      el.textContent = Math.round(meta * (1 - Math.pow(1 - t, 3))) + (t === 1 && meta >= 100 ? '+' : '');
      if (t < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
  const obsContadores = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        contar(entrada.target);
        obsContadores.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-contar]').forEach((el) => obsContadores.observe(el));

  /* 6. Tooltips y popovers de Bootstrap */
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
  document.querySelectorAll('[data-bs-toggle="popover"]').forEach((el) => new bootstrap.Popover(el));

  /* 7. Catálogo: filtros por género */
  const botonesFiltro = document.querySelectorAll('.filtros button');
  botonesFiltro.forEach((boton) => {
    boton.addEventListener('click', () => {
      botonesFiltro.forEach((b) => b.classList.remove('activo'));
      boton.classList.add('activo');
      const filtro = boton.dataset.filtro;
      document.querySelectorAll('#catalogo .item').forEach((item) => {
        const mostrar = filtro === 'todos' || item.dataset.genero === filtro;
        item.classList.toggle('d-none', !mostrar);
      });
    });
  });

  /* 8. Modal de producto: se llena con los datos del botón */
  const modalProducto = document.getElementById('modalProducto');
  if (modalProducto) {
    modalProducto.addEventListener('show.bs.modal', (evento) => {
      const d = evento.relatedTarget.dataset;
      modalProducto.querySelector('#modalImg').src = d.img;
      modalProducto.querySelector('#modalImg').alt = `Perfume ${d.nombre} de ${d.marca}`;
      modalProducto.querySelector('#modalMarca').textContent = d.marca;
      modalProducto.querySelector('#modalNombre').textContent = d.nombre;
      modalProducto.querySelector('#modalMl').textContent = d.ml;
      modalProducto.querySelector('#modalDesc').textContent = d.desc;
      modalProducto.querySelector('#modalFamilia').textContent = d.familia;
      modalProducto.querySelector('#modalPrecio').textContent = d.precio;
      modalProducto.querySelector('#modalNotas').innerHTML = d.notas
        .split(',')
        .map((nota) => `<span>${nota.trim()}</span>`)
        .join('');
      const texto = encodeURIComponent(`Hola Essenza, me interesa el perfume ${d.nombre} de ${d.marca} (${d.precio}).`);
      modalProducto.querySelector('#modalWhats').href = `https://wa.me/50671673713?text=${texto}`;
    });
  }

  /* 9. Modal de galería: muestra la foto en grande */
  const modalGaleria = document.getElementById('modalGaleria');
  if (modalGaleria) {
    modalGaleria.addEventListener('show.bs.modal', (evento) => {
      const d = evento.relatedTarget.dataset;
      const img = modalGaleria.querySelector('#galeriaImg');
      img.src = d.img;
      img.alt = d.titulo;
      modalGaleria.querySelector('#galeriaTitulo').textContent = d.titulo;
    });
  }
});
