const items = JSON.parse(document.getElementById('data').textContent);
const rows = document.getElementById('rows');
const search = document.getElementById('search');
const category = document.getElementById('category');
const dialog = document.getElementById('detail');
const normalize = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const compact = s => normalize(s).replace(/ /g, '');

for (const name of [...new Set(items.map(x => x.category))].sort((a, b) => a.localeCompare(b, 'fr'))) {
  const option = document.createElement('option');
  option.value = name;
  option.textContent = name;
  category.append(option);
}

function el(tag, cls, text) {
  const element = document.createElement(tag);
  if (cls) element.className = cls;
  if (text !== undefined) element.textContent = text;
  return element;
}

function show(part) {
  document.getElementById('title').textContent = part.model;
  document.getElementById('part-brand').textContent = part.brand;
  document.getElementById('part').textContent = part.type;
  document.getElementById('description').textContent = part.detail;
  document.getElementById('stock').textContent = `Quantité disponible : ${part.qty} ${part.qty > 1 ? 'pièces ou ensembles' : 'pièce ou ensemble'}`;
  document.getElementById('uncertain').hidden = !part.uncertain;
  document.getElementById('reference').textContent = `Référence de stock : ${part.id} · Comptage du 29 décembre 2026`;
  dialog.showModal();
}

function render() {
  const terms = normalize(search.value).split(' ').filter(Boolean);
  const list = items.filter(part => {
    const hay = compact([part.brand, part.model, part.type, part.detail, part.id, part.category].join(' '));
    return (!category.value || part.category === category.value) && terms.every(term => hay.includes(term));
  });
  rows.replaceChildren();
  let total = 0;
  for (const part of list) {
    total += part.qty;
    const row = el('article', 'item');
    const label = el('div', 'item-label');
    label.append(el('span', 'model', part.model), el('span', 'item-separator', ' · '), el('span', 'piece', part.type));
    const button = el('button', null, 'Détails / contact');
    button.type = 'button';
    button.setAttribute('aria-label', `Détails : ${part.type} ${part.model} ${part.id}`);
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => show(part));
    row.append(label, button);
    rows.append(row);
  }
  document.getElementById('results').textContent = `${list.length} référence${list.length > 1 ? 's' : ''} · ${total} pièce${total > 1 ? 's' : ''} ou ensemble${total > 1 ? 's' : ''}${search.value || category.value ? ' trouvé' + (total > 1 ? 's' : '') : ' sur place'}`;
  document.getElementById('empty').hidden = list.length > 0;
}

search.addEventListener('input', render);
category.addEventListener('change', render);
document.getElementById('clear').addEventListener('click', () => {
  search.value = '';
  category.value = '';
  render();
  search.focus();
});
document.getElementById('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
render();
