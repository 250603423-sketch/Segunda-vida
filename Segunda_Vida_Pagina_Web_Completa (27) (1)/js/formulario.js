const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('¡Gracias por tu mensaje! Este formulario es una demostración: para recibir mensajes reales necesita conectarse a un servicio de formularios.');
    contactForm.reset();
  });
}
