/**
 * Alex Rivera Portfolio — main.js
 * Handles: mobile nav, form validation, filter, footer year
 * Accessibility-first: focus management, ARIA live, keyboard support
 */

/* ── Footer year ──────────────────────────────────────────────── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── Mobile navigation toggle ─────────────────────────────────── */
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navToggle.setAttribute(
      'aria-label',
      isOpen ? 'Open navigation menu' : 'Close navigation menu'
    );
    primaryNav.classList.toggle('is-open', !isOpen);
  });

  // Close nav when a link inside it is clicked
  primaryNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation menu');
      primaryNav.classList.remove('is-open');
    });
  });

  // Close nav on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open navigation menu');
      primaryNav.classList.remove('is-open');
      navToggle.focus();
    }
  });
}

/* ── Project filter (work.html) ────────────────────────────────── */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectItems = document.querySelectorAll('.project-card--full');

if (filterBtns.length && projectItems.length) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update ARIA pressed state
      filterBtns.forEach(b => {
        b.setAttribute('aria-pressed', 'false');
        b.classList.remove('filter-btn--active');
      });
      btn.setAttribute('aria-pressed', 'true');
      btn.classList.add('filter-btn--active');

      // Filter items
      let visibleCount = 0;
      projectItems.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.hidden = !match;
        if (match) visibleCount++;
      });

      // Announce result to screen readers
      const list = document.querySelector('.project-list--full');
      if (list) {
        list.setAttribute(
          'aria-label',
          `Projects – ${visibleCount} result${visibleCount !== 1 ? 's' : ''}`
        );
      }
    });
  });
}

/* ── Contact form validation ───────────────────────────────────── */
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form && statusEl) {

  // Real-time validation helpers
  function showError(fieldId, message) {
    const errorEl = document.getElementById(`${fieldId}-error`);
    const inputEl = document.getElementById(fieldId);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) {
      inputEl.setAttribute('aria-invalid', 'true');
      inputEl.classList.add('field-input--invalid');
    }
  }

  function clearError(fieldId) {
    const errorEl = document.getElementById(`${fieldId}-error`);
    const inputEl = document.getElementById(fieldId);
    if (errorEl) errorEl.textContent = '';
    if (inputEl) {
      inputEl.setAttribute('aria-invalid', 'false');
      inputEl.classList.remove('field-input--invalid');
    }
  }

  function validateName(value) {
    if (!value.trim()) return 'Full name is required.';
    if (value.trim().length < 2) return 'Name must be at least 2 characters.';
    return '';
  }

  function validateEmail(value) {
    if (!value.trim()) return 'Email address is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address.';
    return '';
  }

  function validateMessage(value) {
    if (!value.trim()) return 'A message is required.';
    if (value.trim().length < 20) return 'Please write at least 20 characters.';
    return '';
  }

  // Validate on blur for inline feedback
  const nameInput    = document.getElementById('name');
  const emailInput   = document.getElementById('email');
  const messageInput = document.getElementById('message');

  nameInput?.addEventListener('blur', () => {
    const err = validateName(nameInput.value);
    err ? showError('name', err) : clearError('name');
  });

  emailInput?.addEventListener('blur', () => {
    const err = validateEmail(emailInput.value);
    err ? showError('email', err) : clearError('email');
  });

  messageInput?.addEventListener('blur', () => {
    const err = validateMessage(messageInput.value);
    err ? showError('message', err) : clearError('message');
  });

  // Clear error on input
  [nameInput, emailInput, messageInput].forEach(input => {
    input?.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        clearError(input.id);
      }
    });
  });

  // Submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameVal    = nameInput?.value ?? '';
    const emailVal   = emailInput?.value ?? '';
    const messageVal = messageInput?.value ?? '';
    const privacyEl  = document.getElementById('privacy');
    const submitBtn  = document.getElementById('submit-btn');

    // Validate all required fields
    let hasError = false;

    const nameErr = validateName(nameVal);
    if (nameErr) { showError('name', nameErr); hasError = true; }
    else clearError('name');

    const emailErr = validateEmail(emailVal);
    if (emailErr) { showError('email', emailErr); hasError = true; }
    else clearError('email');

    const messageErr = validateMessage(messageVal);
    if (messageErr) { showError('message', messageErr); hasError = true; }
    else clearError('message');

    if (privacyEl && !privacyEl.checked) {
      const privacyErr = document.getElementById('privacy-error');
      if (privacyErr) privacyErr.textContent = 'You must agree to the privacy policy.';
      hasError = true;
    } else {
      const privacyErr = document.getElementById('privacy-error');
      if (privacyErr) privacyErr.textContent = '';
    }

    if (hasError) {
      // Move focus to first invalid field
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      statusEl.className = 'form-status form-status--error';
      statusEl.textContent = 'Please correct the errors above before sending.';
      return;
    }

    // Simulate async submit
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    try {
      await new Promise(resolve => setTimeout(resolve, 1200)); // Simulated network

      statusEl.className = 'form-status form-status--success';
      statusEl.textContent =
        '✓ Message sent! I typically reply within one business day.';

      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send message';
      statusEl.focus();

    } catch (err) {
      statusEl.className = 'form-status form-status--error';
      statusEl.textContent =
        'Something went wrong. Please try again or email hello@alexrivera.dev directly.';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send message';
    }
  });
}
