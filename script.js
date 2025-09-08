// Ver más / Ver menos funcionalidad
document.querySelectorAll('.andes-card').forEach(card => {
  const paragraph = card.querySelector('p');
  const fullText = paragraph.getAttribute('data-full');
  const shortText = paragraph.childNodes[0].nodeValue.trim(); // toma solo lo que ya está en el <p>, sin modificar

  const updateText = (expanded) => {
    paragraph.innerHTML = expanded
      ? fullText + ' <span class="ver-mas">ver menos</span>'
      : shortText + ' <span class="ver-mas">ver más</span>';

    paragraph.querySelector('.ver-mas').addEventListener('click', () => {
      updateText(!expanded);
    });
  };

  updateText(false);
});

document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".cafe-card");
  const popups = document.querySelectorAll(".popup");
  const closeBtns = document.querySelectorAll(".popup .close");
  const body = document.body;

  // Aseguramos que los popups estén ocultos al cargar
  popups.forEach(p => p.style.display = "none");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const popupId = card.getAttribute("data-popup");
      const popup = document.getElementById(popupId);
      if (popup) {
        popup.style.display = "flex";
        body.classList.add("popup-open");
      }
    });
  });

  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      popups.forEach(p => p.style.display = "none");
      body.classList.remove("popup-open");
    });
  });

  // Auto scroll carrusel horizontal de forma armónica
  const carousel = document.getElementById("cafe-carousel");
  let direction = 1;
  setInterval(() => {
    carousel.scrollLeft += direction;
    if (
      carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth ||
      carousel.scrollLeft <= 0
    ) {
      direction *= -1;
    }
  }, 25);
});

// También abrir popup desde botón Ver más
  const verMasButtons = document.querySelectorAll(".ver-mas-btn");
  verMasButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // Evita propagación por si está dentro de .cafe-card
      const popupId = btn.getAttribute("data-popup");
      const popup = document.getElementById(popupId);
      if (popup) {
        popup.style.display = "flex";
        body.classList.add("popup-open");
      }
    });
  });

  //  Scroll Reveal para sección "¿Por qué tomar nuestro café?"
document.addEventListener("DOMContentLoaded", function () {
  const cuadros = document.querySelectorAll(".cafe-cuadro");
  const mapa = document.querySelector(".cafe-mapa");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      } else {
        entry.target.classList.remove("visible"); // Para reactivar animación si se regresa
      }
    });
  }, {
    threshold: 0.2
  });

  cuadros.forEach(cuadro => observer.observe(cuadro));
  if (mapa) observer.observe(mapa);
});

// Animación por scroll para sección "¿Cómo emerge la marca?"
const animatedElements = document.querySelectorAll('.fade-in, .fade-in-right');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    } else {
      entry.target.classList.remove('visible'); // Para que se vuelva a animar
    }
  });
}, {
  threshold: 0.2
});

animatedElements.forEach(el => observer.observe(el));

// Scroll reveal para elementos .reveal-on-scroll
document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll('.reveal-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  }, { threshold: 0.2 });

  reveals.forEach(el => observer.observe(el));
});

// Scroll reveal para elementos .reveal
const reveals = document.querySelectorAll('.reveal');
function revealOnScroll() {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add('visible');
    } else {
      el.classList.remove('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// POPUP Contacto
document.getElementById('openContactPopup').addEventListener('click', () => {
  document.getElementById('contactPopup').style.display = 'flex';
  document.body.classList.add('popup-open');
});

document.querySelector('#contactPopup .close').addEventListener('click', () => {
  document.getElementById('contactPopup').style.display = 'none';
  document.body.classList.remove('popup-open');
});

// Mostrar/ocultar email
document.querySelector('.email-icon').addEventListener('click', () => {
  const emailInfo = document.getElementById('emailInfo');
  emailInfo.classList.toggle('hidden');
});

// Mostrar/ocultar teléfono
document.querySelector('.phone-icon').addEventListener('click', () => {
  const phoneInfo = document.getElementById('phoneInfo');
  phoneInfo.classList.toggle('hidden');
});