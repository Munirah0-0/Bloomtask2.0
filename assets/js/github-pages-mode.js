/* BloomTask GitHub Pages compatibility layer.
   Original stylesheet and page markup are retained. PHP/MySQL operations are not available here. */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const message = document.createElement('div');
      message.className = 'alert alert-error';
      message.textContent = 'This GitHub Pages edition is a static preview. PHP/MySQL account and database actions require the original hosted application.';
      const old = form.parentElement.querySelector('.github-pages-notice');
      if (old) old.remove();
      message.classList.add('github-pages-notice');
      form.parentElement.insertBefore(message, form);
    });
  });
  document.querySelectorAll('a[href$=".html"]').forEach(a => {
    // Leave navigation to the converted static pages intact.
  });
});