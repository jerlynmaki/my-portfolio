// Contact form validation. When everything is valid it opens the visitor's mail app
// with a pre-filled message to Jerlyn's public email.

const EMAIL_TO = 'jerlynmakiling0518@gmail.com';
// Simple format check: something@something.something, no spaces
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const form = document.querySelector('.contact-form');

// Returns an error message for a field, or an empty string when the value is fine
function getError(field) {
  const value = field.value.trim();

  if (field.name === 'name') {
    return value === '' ? 'Please enter your name.' : '';
  }
  if (field.name === 'email') {
    if (value === '') return 'Please enter your email address.';
    if (!EMAIL_PATTERN.test(value)) return 'Please enter a valid email, like name@example.com.';
    return '';
  }
  if (field.name === 'message') {
    if (value === '') return 'Please enter a message.';
    if (value.length < 10) return 'Please write at least 10 characters.';
    return '';
  }
  return '';
}

// Shows or clears the error for one field. Returns true when the field is valid.
function checkField(field) {
  const error = getError(field);
  const errorText = document.getElementById(`${field.id}-error`);

  if (error) {
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.removeAttribute('aria-invalid');
  }
  if (errorText) {
    errorText.textContent = error;
  }
  return error === '';
}

if (form) {
  const fields = form.querySelectorAll('.field__input');
  const status = form.querySelector('.form-status');
  const submitButton = form.querySelector('[type="submit"]');

  // The button starts disabled in the HTML; turn it on now that validation is ready
  submitButton.disabled = false;

  fields.forEach((field) => {
    // On blur: check fields the visitor has typed in, or ones already showing an error
    field.addEventListener('blur', (event) => {
      // Skip when the visitor is clicking Send: a new error line would push the button
      // down mid-click and the click would miss. The submit check covers every field.
      if (event.relatedTarget === submitButton) {
        return;
      }
      if (field.value.trim() !== '' || field.hasAttribute('aria-invalid')) {
        checkField(field);
      }
    });

    // While typing: clear the error as soon as the field becomes valid
    field.addEventListener('input', () => {
      if (field.hasAttribute('aria-invalid')) {
        checkField(field);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    // Stop the browser's built-in mailto: submit; this script builds a better one
    event.preventDefault();
    status.textContent = '';

    let firstInvalid = null;
    fields.forEach((field) => {
      const valid = checkField(field);
      if (!valid && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    // encodeURIComponent keeps spaces, line breaks and symbols safe inside the link
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    window.location.href = `mailto:${EMAIL_TO}?subject=${subject}&body=${body}`;

    status.textContent = `Thanks, ${name}! Your mail app should open with your message ready to send. If it doesn't, email ${EMAIL_TO} directly.`;
  });
}
