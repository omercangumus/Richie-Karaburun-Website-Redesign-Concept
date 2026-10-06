const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

const showTestimonials = document.querySelector('#show-testimonials');
const hideTestimonials = document.querySelector('#hide-testimonials');
const allTestimonials = document.querySelector('#all-testimonials');
if (showTestimonials && hideTestimonials && allTestimonials) {
  showTestimonials.addEventListener('click', () => {
    allTestimonials.hidden = false;
    showTestimonials.hidden = true;
  });
  hideTestimonials.addEventListener('click', () => {
    allTestimonials.hidden = true;
    showTestimonials.hidden = false;
  });
}

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    status.textContent = 'Thanks — your message is ready for Richie. (Demo only; nothing was sent or stored.)';
    form.reset();
  });
}
