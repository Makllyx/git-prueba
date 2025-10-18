document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const cta = document.getElementById('cta');
  if (cta) {
    cta.addEventListener('click', () => {
      document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  if (form && statusEl) {
    form.addEventListener('submit', () => {
      const name = document.getElementById('name');
      statusEl.textContent = `¡Gracias${name && name.value ? `, ${name.value}` : ''}! Te responderemos pronto.`;
    });
  }
});
