/* Soul Sisters Mahjong theme script: menu, product photos and options, sort. */
(function () {
  // Mobile menu
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  // Product photo thumbnails
  var main = document.getElementById('ProductMainPhoto');
  document.querySelectorAll('.thumb').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!main) return;
      main.removeAttribute('srcset');
      main.src = btn.getAttribute('data-full');
    });
  });

  // Variant select updates price and button
  document.querySelectorAll('[data-variant-select]').forEach(function (select) {
    var form = select.closest('form');
    var priceEl = document.querySelector('[data-price-wrap] [data-price]');
    var addBtn = form && form.querySelector('[data-add]');
    var label = addBtn ? addBtn.textContent.trim() : '';
    select.addEventListener('change', function () {
      var opt = select.options[select.selectedIndex];
      if (priceEl) priceEl.textContent = opt.getAttribute('data-price');
      var ok = opt.getAttribute('data-available') === 'true';
      if (addBtn) { addBtn.disabled = !ok; addBtn.textContent = ok ? label : 'Sold out'; }
      var url = new URL(window.location.href);
      url.searchParams.set('variant', opt.value);
      window.history.replaceState({}, '', url.toString());
    });
  });

  // Sort menu submits on change
  document.querySelectorAll('[data-autosubmit]').forEach(function (el) {
    el.addEventListener('change', function () { el.form.submit(); });
  });
})();
