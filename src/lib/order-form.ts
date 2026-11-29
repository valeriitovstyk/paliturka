/** Перевірка й надсилання форми заявки. Endpoint: сервіс форм зараз, власний /api/orders згодом. */
export function attachOrderForm(form: HTMLFormElement) {
  const status = form.querySelector<HTMLElement>('.form__status');
  form.addEventListener('submit', async (e) => {
    let firstBad: HTMLInputElement | null = null;
    form.querySelectorAll<HTMLInputElement>('[required]').forEach((f) => {
      const bad = !f.value.trim();
      f.setAttribute('aria-invalid', String(bad));
      const err = document.getElementById(`${f.id}-err`);
      if (err) err.hidden = !bad;
      if (bad && !firstBad) firstBad = f;
    });
    if (firstBad) { e.preventDefault(); (firstBad as HTMLInputElement).focus(); return; }

    const endpoint = form.dataset.endpoint;
    if (!endpoint) return; // no endpoint yet: the browser opens the mail app (mailto action)
    e.preventDefault();
    if (status) status.textContent = 'Надсилаємо…';
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      if (status) status.textContent = 'Дякуємо! Заявку надіслано, відповімо протягом дня.';
    } catch {
      if (status) status.textContent = 'Не вдалося надіслати. Напишіть нам на пошту, будь ласка.';
    }
  });
}
