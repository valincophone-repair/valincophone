(() => {
  const dialog = document.getElementById('device-request');
  const form = document.getElementById('device-request-form');
  const item = document.getElementById('device-request-item');
  const status = dialog.querySelector('[role="status"]');
  const close = dialog.querySelector('.device-request-close');
  const submit = form.querySelector('[type="submit"]');
  const phone = form.elements.namedItem('Téléphone');
  let sending = false;

  document.querySelectorAll('[data-device-request]').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('article');
      const reference = button.dataset.deviceRequest || card.dataset.search;
      const price = card.querySelector('.catalogue-purchase > strong, .atelier-deal-price').textContent.trim();
      form.reset();
      form.hidden = false;
      phone.setCustomValidity('');
      form.elements.namedItem('Appareil').value = reference;
      form.elements.namedItem('Prix').value = price;
      form.elements.namedItem('subject').value = 'Demande de rappel – ' + card.querySelector('h3').textContent.trim();
      item.textContent = reference + ' · ' + price;
      status.textContent = '';
      dialog.showModal();
      form.elements.namedItem('email').focus();
    });
  });

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('cancel', event => {
    if (sending) event.preventDefault();
  });
  phone.addEventListener('input', () => phone.setCustomValidity(''));

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    const number = phone.value.trim();
    const digits = number.replace(/\D/g, '');
    if (!/^\+?[\d\s().-]+$/.test(number) || digits.length < 7 || digits.length > 15) {
      phone.setCustomValidity('Indiquez un numéro de téléphone valide, avec son indicatif si nécessaire.');
      phone.reportValidity();
      return;
    }

    const payload = Object.fromEntries(new FormData(form));
    sending = true;
    submit.disabled = close.disabled = true;
    status.textContent = 'Envoi en cours…';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error('Envoi non confirmé');
      form.reset();
      form.hidden = true;
      status.textContent = 'Votre demande a bien été envoyée. Je vous recontacterai au sujet de cet appareil.';
    } catch {
      status.textContent = 'L’envoi n’a pas pu être confirmé. Vous pouvez réessayer ou appeler l’atelier au 07 54 37 22 33.';
    } finally {
      clearTimeout(timer);
      sending = false;
      submit.disabled = close.disabled = false;
      if (form.hidden) close.focus();
    }
  });
})();
