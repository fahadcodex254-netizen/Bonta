/* Navigation, Scroll Progress & Mobile Menu */
function initNav() {
  var progress = document.querySelector('#progress');
  var nav = document.querySelector('#nav');
  var toTop = document.querySelector('#toTop');
  var sections = document.querySelectorAll('section[id]');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = Math.min(100, (y / Math.max(1, height)) * 100) + '%';
    if (nav) nav.classList.toggle('scrolled', y > 10);
    if (toTop) toTop.classList.toggle('show', y > 600);
    var cur = 'home';
    sections.forEach(function (s) {
      if (y >= s.offsetTop - 140) cur = s.id;
    });
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  var burger = document.querySelector('#burger');
  var menu = document.querySelector('#mobileMenu');
  var overlay = document.querySelector('#overlay');
  
  function closeMenu() {
    if (!burger || !menu || !overlay) return;
    burger.classList.remove('open');
    menu.classList.remove('open');
    overlay.classList.remove('show');
    burger.setAttribute('aria-expanded', 'false');
  }
  
  if (burger && menu && overlay) {
    burger.addEventListener('click', function () {
      var open = !menu.classList.contains('open');
      menu.classList.toggle('open', open);
      overlay.classList.toggle('show', open);
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    overlay.addEventListener('click', closeMenu);
    document.querySelectorAll('#mobileMenu a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  }
}
