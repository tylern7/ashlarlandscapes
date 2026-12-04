(function () {
  // mobile nav
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  function setOpen(open) {
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.classList.toggle('open', open);
  }
  if (burger && menu) {
    burger.addEventListener('click', function () { setOpen(burger.getAttribute('aria-expanded') !== 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) setOpen(false); });
  }

  // open a collapsed detail section from tiles / footer links, then scroll to it
  function openDetail(id) {
    var d = document.getElementById(id);
    if (!d) return;
    d.open = true;
    setTimeout(function () { d.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-open]');
    if (t) { e.preventDefault(); openDetail(t.getAttribute('data-open')); }
  });
  // deep links like #d-stone
  if (location.hash && /^#d-/.test(location.hash)) { openDetail(location.hash.slice(1)); }

  // gallery lightbox
  var lb = document.getElementById('lb');
  var lbimg = document.getElementById('lbimg');
  var lbx = document.getElementById('lbx');
  if (lb && lbimg && typeof lb.showModal === 'function') {
    document.querySelectorAll('.gallery button').forEach(function (b) {
      b.addEventListener('click', function () {
        var im = b.querySelector('img');
        lbimg.src = b.getAttribute('data-full');
        lbimg.alt = im ? im.alt : '';
        lb.showModal();
      });
    });
    lbx.addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
  }
})();
