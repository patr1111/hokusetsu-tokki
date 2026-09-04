(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle('is-stuck', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hero = document.querySelector('.hero');
  if (hero && !reduceMotion) {
    hero.classList.add('is-animate');
  }

  var slidesWrap = document.getElementById('heroSlides');
  if (slidesWrap && !reduceMotion) {
    var slides = slidesWrap.querySelectorAll('img');
    if (slides.length > 1) {
      var index = 0;
      setInterval(function () {
        slides[index].classList.remove('is-active');
        index = (index + 1) % slides.length;
        slides[index].classList.add('is-active');
      }, 5600);
    }
  }

  var targets = document.querySelectorAll(
    '.section .h2, .section .lead, .why > *, .fields__item, .svc__card,' +
    '.case, .flow__step, .lab > *, .mfgBlock, .gallery figure, .tableWrap,' +
    '.importFeature, .profile, .faq, .cta__title, .cta__lead, .cta__btns'
  );

  if (!('IntersectionObserver' in window) || reduceMotion) {
    return;
  }

  Array.prototype.forEach.call(targets, function (el) {
    el.classList.add('reveal');
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

  Array.prototype.forEach.call(targets, function (el) {
    io.observe(el);
  });
})();
