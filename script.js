// Mejoras en la interacción: validación simple y manejo de envío
document.addEventListener('DOMContentLoaded', () => {
  // año en el footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Toggle menú (móvil)
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');
  navToggle && navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    if (navList.style.display === 'flex' || navList.style.display === 'block') {
      navList.style.display = 'none';
    } else {
      navList.style.display = 'block';
      navList.style.flexDirection = 'column';
    }
  });

  // Form
  const form = document.getElementById('formContact');
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');

  function validateEmail(email) {
    // validación razonable
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  function validatePhone(phone) {
    // permite +, espacios, guiones y números (mín 7 dígitos)
    const digits = phone.replace(/[^\d]/g, '');
    return digits.length >= 7;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = '';
    const formData = new FormData(form);
    const name = formData.get('name')?.trim();
    const phone = formData.get('phone')?.trim();
    const email = formData.get('email')?.trim();
    const service = formData.get('service')?.trim();

    // Validaciones
    if (!name) {
      status.textContent = 'Por favor ingresa tu nombre completo.';
      return;
    }
    if (!phone || !validatePhone(phone)) {
      status.textContent = 'Ingresa un número de contacto válido (mínimo 7 dígitos).';
      return;
    }
    if (!email || !validateEmail(email)) {
      status.textContent = 'Ingresa un correo electrónico válido.';
      return;
    }
    if (!service) {
      status.textContent = 'Selecciona el servicio requerido.';
      return;
    }

    // Simular envío 
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';
    status.textContent = 'Procesando solicitud — por favor espera.';

    // Simulación de respuesta
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Enviar solicitud';
      status.innerHTML = `<strong>¡Solicitud enviada!</strong> Gracias ${name}. Nos pondremos en contacto al ${phone} o por correo ${email} en breve.`;
      form.reset();
    }, 900); 
  });

  // Mejora de accesibilidad: cerrar submenu al presionar Escape
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      const submenus = document.querySelectorAll('.submenu');
      submenus.forEach(sm => sm.style.display = 'none');
      if (navList) navList.style.display = window.innerWidth <= 900 ? 'none' : 'flex';
    }
  });
});
