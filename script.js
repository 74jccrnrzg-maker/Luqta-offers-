const searchInput = document.getElementById('search');
const citySelect = document.getElementById('city');
const categorySelect = document.getElementById('category');
const discountSelect = document.getElementById('discount');
const cards = [...document.querySelectorAll('.offer-card')];
const count = document.getElementById('count');
const empty = document.getElementById('empty');

function filterOffers() {
  const query = searchInput.value.trim().toLowerCase();
  const city = citySelect.value;
  const category = categorySelect.value;
  const minDiscount = Number(discountSelect.value);
  let visible = 0;

  cards.forEach(card => {
    const matches = (!query || (card.dataset.search + ' ' + card.textContent).toLowerCase().includes(query))
      && (!city || card.dataset.city === city)
      && (!category || card.dataset.category === category)
      && Number(card.dataset.discount) >= minDiscount;
    card.hidden = !matches;
    if (matches) visible++;
  });

  count.textContent = `${visible} عروض`;
  empty.hidden = visible !== 0;
}

[searchInput, citySelect, categorySelect, discountSelect].forEach(control => {
  control.addEventListener('input', filterOffers);
  control.addEventListener('change', filterOffers);
});
