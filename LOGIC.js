const blockFilter = document.getElementById('blockFilter');
const typeFilter = document.getElementById('typeFilter');
const cards = document.querySelectorAll('.listing-card');
const count = document.getElementById('listingCount');
const noResults = document.getElementById('noResults');

function filterRooms() {
  let shown = 0;
  cards.forEach(card => {
    const blockMatch = blockFilter.value === 'all' || card.dataset.block === blockFilter.value;
    const typeMatch = typeFilter.value === 'all' || card.dataset.type === typeFilter.value;
    card.hidden = !(blockMatch && typeMatch);
    if (!card.hidden) shown++;
  });
  count.textContent = String(shown).padStart(2, '0') + ' LISTINGS';
  noResults.hidden = shown !== 0;
}

document.getElementById('searchBtn').addEventListener('click', filterRooms);
blockFilter.addEventListener('change', filterRooms);
typeFilter.addEventListener('change', filterRooms);

document.querySelectorAll('.request-btn').forEach(button => {
  button.addEventListener('click', () => {
    const room = button.dataset.room;
    alert('Swap request started for ' + room + '. Contact the student and get hostel approval before changing rooms.');
  });
});

document.getElementById('swapForm').addEventListener('submit', event => {
  event.preventDefault();
  const names = ['studentA', 'studentB', 'studentC'].map(id => document.getElementById(id).value.trim());
  const rooms = ['roomA', 'roomB', 'roomC'].map(id => document.getElementById(id).value.trim());
  const result = document.getElementById('swapResult');
  if (new Set(names.map(name => name.toLowerCase())).size !== 3) {
    result.hidden = false;
    result.textContent = 'Please enter three different student names.';
    return;
  }
  result.hidden = false;
  result.innerHTML = '<b>Swap circle created!</b><br>' +
    names[0] + ' (' + rooms[0] + ') → ' + rooms[1] + '<br>' +
    names[1] + ' (' + rooms[1] + ') → ' + rooms[2] + '<br>' +
    names[2] + ' (' + rooms[2] + ') → ' + rooms[0] +
    '<br><br>All three students must agree before asking the hostel office for approval.';
});
