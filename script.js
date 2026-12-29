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

  // Contact form -> private delivery (no email address shown on the site)
  var form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var note = document.getElementById('form-note');
      var btn = document.getElementById('submit-btn');
      if (!get('f-name') || !get('f-email') || !get('f-book')) {
        if (note) { note.hidden = false; note.textContent = 'Please complete your name, email and book title.'; }
        return;
      }
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
      fetch('https://formsubmit.co/ajax/bookbroadcastnetworkjoshua@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: 'Book Broadcast Club feature enquiry - ' + get('f-book'),
          name: get('f-name'), email: get('f-email'), book: get('f-book'),
          genre: get('f-genre'), link: get('f-link'), payment: get('f-payment'),
          preferred_time: get('f-when'), about: get('f-about')
        })
      }).then(function (r) { if (!r.ok) throw new Error('send failed'); return r.json(); })
      .then(function () {
        form.reset();
        if (note) { note.hidden = false; note.textContent = 'Thank you. Your enquiry has been sent. Joshua will reply to your email address.'; }
      }).catch(function () {
        if (note) { note.hidden = false; note.textContent = 'Sorry, the form could not send just now. Please try again in a few minutes.'; }
      }).finally(function () {
        if (btn) { btn.disabled = false; btn.textContent = 'Send Enquiry'; }
      });
    });
  }
});
