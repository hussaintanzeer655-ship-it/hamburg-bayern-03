(() => { // smooth scroll for nav links
  document.querySelectorAll('.timeline-nav a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault(); const id = a.getAttribute('href'); document.querySelector(id).scrollIntoView({behavior:'smooth'});
    });
  });
})();