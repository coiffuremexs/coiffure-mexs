(function () {
  // Gestaffelte Verzögerung für Inhalte in den Karten
  document.querySelectorAll('.reveal').forEach(function (card) {
    var kids = card.querySelectorAll(':scope > .card__body > *, :scope.card--center > *, :scope .gallery > li');
    kids.forEach(function (el, i) { el.style.setProperty('--i', i); });
  });

  // Karten beim Scrollen einblenden
  var cards = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add('is-visible'); });
  }

  // Lightbox für die Galerie
  var box = document.querySelector('.lightbox');
  if (box && typeof box.showModal === 'function') {
    var img = box.querySelector('img');
    document.querySelectorAll('.gallery__item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        img.src = btn.dataset.full;
        img.alt = btn.dataset.alt || '';
        box.showModal();
      });
    });
    box.querySelector('.lightbox__close').addEventListener('click', function () { box.close(); });
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  }

  var y = document.getElementById('jahr');
  if (y) y.textContent = new Date().getFullYear();
})();
