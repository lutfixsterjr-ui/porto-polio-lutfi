(function () {
  'use strict';

  /* ---------- Header: shadow line saat discroll ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Tutup' : 'Menu';
  }
  toggle.addEventListener('click', function () {
    setMenu(!nav.classList.contains('is-open'));
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { setMenu(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  /* ---------- Link nav aktif sesuai section ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Akordeon proyek (satu terbuka sekali waktu) ---------- */
  var projects = Array.prototype.slice.call(document.querySelectorAll('.project'));

  function setProject(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.project-head').setAttribute('aria-expanded', String(open));
  }
  projects.forEach(function (item) {
    item.querySelector('.project-head').addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      projects.forEach(function (p) { setProject(p, false); });
      setProject(item, willOpen);
    });
  });

  /* ---------- Muncul halus saat discroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Form kontak: membuka aplikasi email ---------- */
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  var TO = 'lutfixster.j.r@gmail.com';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nama = form.nama, email = form.email, pesan = form.pesan;
    var valid = true;

    [nama, email, pesan].forEach(function (f) {
      var ok = f.value.trim() !== '' && (f !== email || /^\S+@\S+\.\S+$/.test(f.value.trim()));
      f.classList.toggle('is-invalid', !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      status.textContent = 'Lengkapi semua kolom dengan benar dulu ya.';
      status.classList.add('is-error');
      return;
    }

    var subject = 'Pesan dari portofolio: ' + nama.value.trim();
    var body = pesan.value.trim() + '\n\n— ' + nama.value.trim() + ' (' + email.value.trim() + ')';
    window.location.href = 'mailto:' + TO +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    status.textContent = 'Membuka aplikasi email Anda…';
    status.classList.remove('is-error');
  });

  /* ---------- Tahun di footer ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();
})();
