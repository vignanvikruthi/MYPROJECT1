const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
    }
  });
}, {
  threshold: 0.08
});

document.querySelectorAll('.fade-in').forEach(el => {
  observer.observe(el);
});

function submitForm(e) {
  e.preventDefault();

  const toast = document.getElementById('toast');

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);

  e.target.reset();
}

document.querySelectorAll('a[href^="#"]').forEach(a => {

  a.addEventListener('click', e => {

    e.preventDefault();

    const id = a.getAttribute('href');

    const el = document.querySelector(id);

    if (el) {
      el.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }

  });

});