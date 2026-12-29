// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('nav.main');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Mark current page in nav
  var page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main a').forEach(function (a) {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Submit form -> prefilled email (no backend, nothing stored)
  var form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };
      var name = get('f-name');
      var book = get('f-book');
      var subject = 'Book Broadcast Club feature enquiry' + (book ? ' — ' + book : '');
      var lines = [
        'Hello Joshua,',
        '',
        'I would like to enquire about a Book Broadcast Club author feature.',
        '',
        'Name: ' + name,
        'Email: ' + get('f-email'),
        'Book / project title: ' + book,
        'Genre or field: ' + get('f-genre'),
        'Book link (if any): ' + get('f-link'),
        'Preferred payment option: ' + get('f-payment'),
        'Preferred interview date, time and time zone: ' + get('f-when'),
        '',
        'About the book and what I would like to talk about:',
        get('f-about'),
        '',
        'Thank you.'
      ];
      var url = 'mailto:bookbroadcastnetworkjoshua@gmail.com'
        + '?subject=' + encodeURIComponent(subject)
        + '&body=' + encodeURIComponent(lines.join('\n'));
      window.location.href = url;
      var note = document.getElementById('form-note');
      if (note) note.hidden = false;
    });
  }
});
