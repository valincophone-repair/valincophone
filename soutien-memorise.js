/* This is a display preference chosen by the visitor, not proof of subscription.
   It contains no identity or payment data and never grants benefits. */
(() => {
  'use strict';
  const key = 'valincophone-soutien-affichage-v1';
  const panels = Array.from(document.querySelectorAll('.donor')).map(details => {
    const summary = details.querySelector('summary');
    const panel = details.querySelector('p');
    if (!summary || !panel) return null;
    return { details, summary, panel, label: summary.textContent,
      visitorContent: Array.from(panel.childNodes, node => node.cloneNode(true)) };
  }).filter(Boolean);
  if (!panels.length) return;

  let supporter = false;
  try { supporter = localStorage.getItem(key) === '1'; } catch { /* Visitors can still use the site. */ }

  function button(label, handler, className) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = className;
    element.textContent = label;
    element.addEventListener('click', handler);
    return element;
  }

  function choose(value, origin) {
    supporter = value;
    let remembered = true;
    try {
      if (value) localStorage.setItem(key, '1');
      else localStorage.removeItem(key);
    } catch { remembered = false; }
    render();
    const status = origin.panel.querySelector('.supporter-status');
    status.textContent = remembered
      ? (value ? 'Ce choix est mémorisé sur ce navigateur.' : 'Le lien « Soutenir l’atelier » est réaffiché.')
      : 'Le changement est visible ici, mais ce navigateur ne permet pas de le mémoriser.';
    origin.summary.focus({ preventScroll: true });
  }

  function render() {
    for (const item of panels) {
      const { details, summary, panel } = item;
      panel.classList.add('supporter-panel');
      details.dataset.supporter = String(supporter);
      summary.textContent = supporter ? 'Merci pour votre soutien' : item.label;
      panel.replaceChildren();
      if (supporter) {
        const thanks = document.createElement('span');
        thanks.textContent = 'Votre soutien est précieux : il m’aide à faire vivre cet atelier indépendant, à m’équiper et à continuer de vous accompagner. Merci de votre confiance !';
        const benefits = document.createElement('span');
        benefits.className = 'supporter-reminder';
        benefits.textContent = 'Pensez à réclamer vos avantages : ils sont là pour vous. N’hésitez pas à me contacter pour en profiter.';
        const link = document.createElement('a');
        link.className = 'supporter-benefits';
        link.href = '/soutenir-atelier.html#avantages';
        link.textContent = 'Retrouver mes avantages';
        const reset = button('Réafficher « Soutenir l’atelier »', () => choose(false, item), 'supporter-reset');
        reset.title = 'Effacer uniquement cette préférence sur ce navigateur';
        panel.append(thanks, benefits, link, reset);
      } else {
        panel.append(...item.visitorContent.map(node => node.cloneNode(true)));
        panel.append(button('Je soutiens déjà l’atelier', () => choose(true, item), 'supporter-choice'));
      }
      const status = document.createElement('span');
      status.className = 'supporter-status';
      status.setAttribute('role', 'status');
      status.setAttribute('aria-live', 'polite');
      panel.append(status);
    }
  }

  panels.forEach(({ details, summary }) => details.addEventListener('keydown', event => {
    if (event.key === 'Escape' && details.open) {
      details.open = false;
      summary.focus({ preventScroll: true });
      event.stopPropagation();
    }
  }));
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    supporter = event.key === key && event.newValue === '1';
    render();
  });
  render();
})();
