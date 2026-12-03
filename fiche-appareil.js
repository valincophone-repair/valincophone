(() => {
  const dialog = document.getElementById('device-details');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const image = dialog.querySelector('#device-details-image');
  const frame = dialog.querySelector('.device-details-photo');
  const views = dialog.querySelector('.device-details-views');
  const request = dialog.querySelector('.device-details-request');
  const payment = dialog.querySelector('.device-details-payment');
  const paymentNote = dialog.querySelector('.device-details-payment-note');
  const close = dialog.querySelector('.device-details-close');
  let selectedCard;
  let trigger;

  function showPhoto(photo, index) {
    image.src = photo.currentSrc || photo.src;
    image.alt = photo.alt;
    views.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }

  document.querySelectorAll('[data-device-details]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      trigger = link;
      selectedCard = link.closest('article');
      const local = selectedCard.classList.contains('atelier-deal');
      const photos = [...selectedCard.querySelectorAll('.catalogue-image img, .atelier-deal-photo-frame img')];
      if (selectedCard.dataset.deviceExtraPhoto) photos.push({src:selectedCard.dataset.deviceExtraPhoto,alt:selectedCard.querySelector('h3').textContent + ' — autre vue du fournisseur'});
      const selectedPhoto = Math.max(0, photos.findIndex(photo => !photo.hidden));
      dialog.querySelector('#device-details-title').textContent = selectedCard.querySelector('h3').textContent;
      dialog.querySelector('.device-details-reference').textContent = local
        ? 'Occasion · Très bon état · 256 Go · 8 Go de RAM'
        : selectedCard.dataset.search;
      const specs = dialog.querySelector('.device-details-specs');
      specs.replaceChildren();
      const originalSpecs = selectedCard.querySelector('.atelier-deal-specs, .catalogue-card-body > ul');
      if (originalSpecs) specs.append(originalSpecs.cloneNode(true));
      const description = selectedCard.querySelector('.atelier-deal-description');
      if (description) specs.prepend(description.cloneNode(true));
      dialog.querySelector('.device-details-price').textContent = selectedCard.querySelector('.catalogue-purchase > strong, .atelier-deal-price').textContent;
      dialog.querySelector('.device-details-availability').textContent = local
        ? 'En stock · 1 exemplaire. Disponible immédiatement, avec remise possible aujourd’hui sur rendez-vous au point convenu ensemble.'
        : 'Sur commande · disponibilité prévue sous 24 à 48 h après confirmation de votre commande.';
      dialog.querySelector('.device-details-caption').textContent = local
        ? 'Photos de cet appareil, prises à l’atelier. L’étiquette d’identification est masquée.'
        : selectedCard.dataset.category === 'ordinateurs'
          ? 'Photos d’illustration du fournisseur. Le clavier montré peut différer : la configuration proposée est bien AZERTY française.'
          : 'Photos d’illustration du fournisseur. L’état exact est confirmé avant la commande.';
      const paymentLink = selectedCard.querySelector('[data-device-payment]');
      payment.hidden = !paymentLink;
      paymentNote.hidden = !paymentLink;
      if (paymentLink) {
        payment.href = paymentLink.href;
        payment.textContent = paymentLink.textContent;
      } else {
        payment.removeAttribute('href');
      }
      request.classList.toggle('button-primary', !paymentLink);
      request.classList.toggle('button-secondary', !!paymentLink);
      request.textContent = paymentLink ? 'Être recontacté' : local ? 'Ce téléphone m’intéresse' : 'Demander cet appareil';
      dialog.querySelector('.device-details-call').textContent = local ? 'Appeler pour le récupérer aujourd’hui' : 'Appeler l’atelier';
      frame.classList.toggle('device-details-photo-local', local);
      views.replaceChildren();
      views.hidden = photos.length < 2;
      photos.forEach((photo, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = local && photos.length === 2 ? ['Face', 'Dos'][index] : 'Photo ' + (index + 1);
        button.setAttribute('aria-controls', 'device-details-image');
        button.addEventListener('click', () => showPhoto(photo, index));
        views.append(button);
      });
      showPhoto(photos[selectedPhoto], selectedPhoto);
      dialog.showModal();
      dialog.scrollTop = 0;
      document.documentElement.classList.add('device-details-open');
    });
  });

  close.addEventListener('click', () => dialog.close());
  let backdropDown = false;
  function outside(event) {
    const r = dialog.getBoundingClientRect();
    return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
  }
  dialog.addEventListener('pointerdown', event => { backdropDown = event.target === dialog && outside(event); });
  dialog.addEventListener('click', event => {
    if (backdropDown && event.target === dialog && outside(event)) dialog.close();
    backdropDown = false;
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('device-details-open');
    if (!document.getElementById('device-request').open) trigger?.focus({preventScroll: true});
  });
  request.addEventListener('click', () => {
    const originalButton = selectedCard.querySelector('[data-device-request]');
    dialog.close();
    originalButton.click();
  });
})();
