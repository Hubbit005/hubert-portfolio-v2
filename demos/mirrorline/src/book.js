// The form has no backend. It validates, then says plainly that nothing was sent.
export function initBook() {
  const form = document.querySelector('.form');
  if (!form) return;
  const msg = form.querySelector('.form__msg');
  form.addEventListener('input', (e) => e.target.closest('.field')?.classList.remove('is-invalid'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let first = null;
    form.querySelectorAll('[required]').forEach((el) => {
      const bad = !el.value.trim();
      el.closest('.field').classList.toggle('is-invalid', bad);
      el.setAttribute('aria-invalid', bad);
      if (bad && !first) first = el;
    });
    if (first) {
      msg.classList.remove('is-ok');
      msg.textContent = 'Add your name and a way to reach you.';
      first.focus();
      return;
    }
    const name = form.elements.name.value.trim().split(/\s+/)[0];
    msg.classList.add('is-ok');
    msg.textContent = `Thanks, ${name}. This is a concept site, so nothing was sent. A real studio would call you back within a working day.`;
    form.reset();
  });
}
