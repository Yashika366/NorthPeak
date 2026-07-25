// NorthPeak Digital — vanilla JS, no dependencies.

(function () {
  'use strict';

  /* Mobile nav toggle */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close the menu after a link is chosen (mobile)
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Contact form: client-side validation */
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  if (!form) return;

  var validators = {
    name: function (value) {
      return value.trim().length >= 2 ? '' : 'Enter your full name.';
    },
    email: function (value) {
      var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return pattern.test(value.trim()) ? '' : 'Enter a valid email address.';
    },
    budget: function (value) {
      return value ? '' : 'Choose a budget range.';
    },
    message: function (value) {
      return value.trim().length >= 10 ? '' : 'Tell us a little more (10+ characters).';
    }
  };

  function showError(fieldName, message) {
    var row = form.querySelector('[name="' + fieldName + '"]').closest('.form-row');
    var errorEl = form.querySelector('[data-error-for="' + fieldName + '"]');
    if (message) {
      row.classList.add('has-error');
      errorEl.textContent = message;
    } else {
      row.classList.remove('has-error');
      errorEl.textContent = '';
    }
  }

  function validateField(fieldName) {
    var field = form.querySelector('[name="' + fieldName + '"]');
    var message = validators[fieldName](field.value);
    showError(fieldName, message);
    return message === '';
  }

  Object.keys(validators).forEach(function (fieldName) {
    var field = form.querySelector('[name="' + fieldName + '"]');
    field.addEventListener('blur', function () { validateField(fieldName); });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var allValid = Object.keys(validators)
      .map(validateField)
      .every(Boolean);

    if (!allValid) {
      status.textContent = 'Please fix the highlighted fields above.';
      return;
    }

    // No backend in this exercise — this is where a real fetch() call would
    // post to an endpoint or a form service (e.g. Formspree, a serverless
    // function, or your own API).
    status.textContent = 'Thanks — this is a demo form, so nothing was actually sent, but validation passed.';
    form.reset();
  });

  // Small polyfill-free helper used above
  Element.prototype.closest = Element.prototype.closest || function (selector) {
    var el = this;
    while (el) {
      if (el.matches(selector)) return el;
      el = el.parentElement;
    }
    return null;
  };
})();
