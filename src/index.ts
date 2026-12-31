const coupon = document.querySelector<HTMLElement>('.coupon')!;
const terms = coupon.querySelector<HTMLButtonElement>('.terms')!;
const finePrint = coupon.querySelector<HTMLElement>('#fine-print')!;

coupon.onpointerenter = event => {
  if (event.pointerType !== 'touch') finePrint.hidden = false;
};
coupon.onpointerleave = event => {
  if (event.pointerType !== 'touch' && !terms.matches(':focus-visible')) finePrint.hidden = true;
};
terms.onfocus = () => {
  if (terms.matches(':focus-visible')) finePrint.hidden = false;
};
terms.onblur = () => { finePrint.hidden = true; };
terms.onclick = event => {
  finePrint.hidden = event.pointerType === 'touch' && !finePrint.hidden;
};
document.addEventListener('pointerdown', event => {
  if (!coupon.contains(event.target as Node)) finePrint.hidden = true;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') finePrint.hidden = true;
});

const index = document.querySelector<HTMLElement>('#index');

if (index) {
  const select = document.querySelector<HTMLSelectElement>('#sorting')!;
  const free = document.querySelector<HTMLInputElement>('#free')!;
  const list = document.querySelector('#restaurants')!;
  const buttons = index.querySelectorAll<HTMLButtonElement>('[data-sort]');
  // Keep the static, newest-first order for restoring the index and breaking ties.
  const recent = [...list.querySelectorAll<HTMLDetailsElement>(':scope > details')];

  const update = () => {
    const key = select.value.replace(/^low-/, '');
    const ascending = select.value.startsWith('low-');
    const label = select.selectedOptions[0].text;
    document.querySelector('#choice')!.textContent = label;
    index.dataset.order = key;
    for (const button of buttons) {
      const active = button.dataset.sort === key;
      button.classList.toggle('selected', active);
      button.classList.toggle('ascending', active && ascending);
      button.setAttribute('aria-label', `Sort by ${button.dataset.sort}, ${active && !ascending ? 'lowest' : 'highest'} first`);
    }
    const rows = recent.filter(row => !free.checked || row.dataset.free === 'true');
    if (key !== 'recent') {
      rows.sort((a, b) => {
        const x = a.dataset[key];
        const y = b.dataset[key];
        if (x == null || y == null) return Number(x == null) - Number(y == null);
        return ascending ? Number(x) - Number(y) : Number(y) - Number(x);
      });
    }
    list.replaceChildren(...rows);
    document.querySelector<HTMLElement>('#noResults')!.hidden = rows.length > 0;
    document.querySelector('#announcement')!.textContent = `${rows.length} restaurants. ${label}.`;
  };

  function sortReviews() {
    for (const row of recent) row.open = false;
    update();
  }
  select.onchange = sortReviews;
  free.onchange = update;
  for (const button of buttons) {
    button.disabled = false;
    button.onclick = () => {
      const key = button.dataset.sort!;
      select.value = select.value === key ? `low-${key}` : key;
      sortReviews();
    };
  }
  document.querySelector<HTMLElement>('.actions')!.hidden = false;
  update();
}
