(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') {
      fn();
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  function encode(data) {
    return Object.keys(data)
      .map(function (key) {
        return encodeURIComponent(key) + '=' + encodeURIComponent(data[key]);
      })
      .join('&');
  }

  ready(function () {
    var forms = document.querySelectorAll('form[data-netlify="true"][name="newsletter"]');
    if (!forms.length) return;

    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        if (!window.fetch) return;
        e.preventDefault();

        var statusEl = form.querySelector('[data-newsletter-status]');
        var submitBtn = form.querySelector('button[type="submit"]');
        var emailEl = form.querySelector('input[name="email"]');
        var botField = form.querySelector('input[name="bot-field"]');

        if (botField && botField.value) {
          return;
        }

        var data = {
          'form-name': 'newsletter',
          email: emailEl ? emailEl.value : '',
        };

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.dataset.originalText = submitBtn.textContent;
          submitBtn.textContent = 'Sending...';
        }
        if (statusEl) {
          statusEl.hidden = true;
          statusEl.textContent = '';
        }

        fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encode(data),
        })
          .then(function (response) {
            if (!response.ok) throw new Error('Network response was not ok');
            form.reset();
            if (statusEl) {
              statusEl.textContent = 'Thanks for subscribing!';
              statusEl.hidden = false;
              statusEl.setAttribute('role', 'status');
            }
          })
          .catch(function () {
            if (statusEl) {
              statusEl.textContent = 'Something went wrong. Please try again or email chevrahmh@gmail.com.';
              statusEl.hidden = false;
              statusEl.setAttribute('role', 'alert');
            }
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = submitBtn.dataset.originalText || 'Subscribe';
            }
          });
      });
    });
  });
})();
