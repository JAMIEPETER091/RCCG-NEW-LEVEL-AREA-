const navbar = document.getElementById('mainNav');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

document.querySelectorAll('#navMenu .nav-link, #navMenu .btn').forEach(link => {
  link.addEventListener('click', () => {
    if (navMenu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const photoModal = document.getElementById('photoModal');
const photoModalImg = document.getElementById('photoModalImg');

photoModal.addEventListener('show.bs.modal', e => {
  const img = e.relatedTarget ? e.relatedTarget.querySelector('img') : null;
  if (!img) {
    e.preventDefault();
    return;
  }
  photoModalImg.src = img.src;
  photoModalImg.alt = img.alt;
});

document.getElementById('videos-tab').addEventListener('hide.bs.tab', () => {
  document.querySelectorAll('#videos video').forEach(video => video.pause());
});

// Contact Form
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', e => {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const message = document.getElementById('message').value.trim();
  const chosenNumber = document.getElementById('whatsappChoice').value;

  const text = `Hello, my name is ${name}.\nPhone: ${phone}\n\n${message}`;
  window.open(`https://wa.me/${chosenNumber}?text=${encodeURIComponent(text)}`, '_blank');

  formMsg.textContent = 'Opening WhatsApp. Please press send to deliver your message.';
  formMsg.classList.remove('d-none');
  form.reset();
  form.classList.remove('was-validated');
  setTimeout(() => formMsg.classList.add('d-none'), 6000);
});

// Prayer Request Form
const prayerForm = document.getElementById('prayerForm');
const prayerMsg = document.getElementById('prayerMsg');

prayerForm.addEventListener('submit', e => {
  e.preventDefault();

  if (!prayerForm.checkValidity()) {
    prayerForm.classList.add('was-validated');
    return;
  }

  const name = document.getElementById('prayerName').value.trim();
  const phone = document.getElementById('prayerPhone').value.trim();
  const request = document.getElementById('prayerMessage').value.trim();
  const number = document.getElementById('prayerWhatsapp').value;

  const text = `Prayer Request from ${name}\nPhone: ${phone}\n\n${request}`;
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(text)}`, '_blank');

  prayerMsg.textContent = 'Opening WhatsApp. Please press send to deliver your prayer request.';
  prayerMsg.classList.remove('d-none');
  prayerForm.reset();
  prayerForm.classList.remove('was-validated');
  setTimeout(() => prayerMsg.classList.add('d-none'), 6000);
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('footerWhatsapp').href = 'https://wa.me/2348062342887';