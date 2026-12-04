const nav = document.getElementById('mainNav');
const menuToggle = document.getElementById('menuToggle');
const modal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');

// Abrir ventanas de información
function showModal(title, text) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

// Cerrar ventanas
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

// Desplazarse a una sección
function scrollToSection(selector) {
  const target = document.querySelector(selector);

  if (target) {
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Menú para celulares
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');

  menuToggle.setAttribute(
    'aria-expanded',
    String(isOpen)
  );

  menuToggle.setAttribute(
    'aria-label',
    isOpen ? 'Cerrar menú' : 'Abrir menú'
  );
});

// Cerrar menú al seleccionar una opción
document.querySelectorAll('.nav a, .footer-links a')
.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Botones que llevan a otras secciones
document.querySelectorAll('[data-scroll]')
.forEach(button => {
  button.addEventListener('click', () => {
    scrollToSection(button.dataset.scroll);
  });
});

// Botón de historia
document.getElementById('storyButton')
.addEventListener('click', () => {
  showModal(
    'Una historia para compartir',
    'Desde 1886, Coca-Cola acompaña momentos cotidianos y celebraciones. Esta página es una propuesta creativa inspirada en su universo visual.'
  );
});

// Botón de momentos
document.getElementById('momentButton')
.addEventListener('click', () => {
  showModal(
    'Los momentos nos conectan',
    'Una charla, una sonrisa y algo rico para compartir. La magia está en disfrutar el presente con las personas que queremos.'
  );
});

// Información de los productos
document.querySelectorAll('.product-detail')
.forEach(button => {
  button.addEventListener('click', () => {
    const product = button.dataset.product;

    const descriptions = {
      'Original': 'Coca-Cola Original: el sabor clásico y reconocible que acompaña momentos para compartir.',
      'Zero Azúcar': 'Coca-Cola Zero Azúcar: una alternativa sin azúcar para quienes eligen ese perfil.',
      'Light': 'Coca-Cola Light: una opción ligera con personalidad propia.'
    };

    showModal(product, descriptions[product]);
  });
});

// Botón de todos los productos
document.getElementById('allProducts')
.addEventListener('click', () => {
  showModal(
    'Encuentra tu sabor',
    'Explora las opciones Original, Zero Azúcar y Light. Elige tu favorita y disfruta responsablemente.'
  );
});

// Botón de valores
document.getElementById('valuesButton')
.addEventListener('click', () => {
  showModal(
    'Nuestra esencia',
    'Compartir, disfrutar, conectar y crear recuerdos. Esta experiencia celebra los pequeños momentos que hacen especial cada día.'
  );
});

// Botones para cerrar las ventanas
document.getElementById('modalClose')
.addEventListener('click', closeModal);

document.getElementById('modalOk')
.addEventListener('click', closeModal);

// Cerrar al hacer clic fuera de la ventana
modal.addEventListener('click', event => {
  if (event.target === modal) {
    closeModal();
  }
});

// Cerrar al presionar Escape
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeModal();
  }
});

// Formulario de correo electrónico
document.getElementById('newsletterForm')
.addEventListener('submit', event => {
  event.preventDefault();

  const email = document.getElementById('email');
  const message = document.getElementById('formMessage');

  if (!email.checkValidity()) {
    email.reportValidity();
    return;
  }

  message.textContent =
    '¡Gracias! ' + email.value +
    ' ha sido registrado en esta demostración.';

  message.classList.add('success-message');

  email.value = '';
});