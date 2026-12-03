// The HTML holds production URLs. Point Formspark's redirects at this origin, so staging returns to staging.
const redirects = /** @type {NodeListOf<HTMLInputElement>} */ (
  document.querySelectorAll('input[name="_redirect"], input[name="_error"]')
);
for (const input of redirects)
  input.value = new URL(new URL(input.value).pathname, location.origin).href;

// Without a Turnstile token, Formspark refuses the message, and its redirect loses what the visitor typed (WCAG 3.3.7).
const form = document.querySelector('form.contact');
const alert = /** @type {HTMLElement | null} */ (document.getElementById('contact-alert'));
form?.addEventListener('submit', (event) => {
  const token = /** @type {HTMLInputElement | null} */ (
    form.querySelector('input[name="cf-turnstile-response"]')
  );
  if (token?.value || !alert) return;
  event.preventDefault();
  alert.hidden = false;
  alert.focus();
});
