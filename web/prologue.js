const typeFilter = document.getElementById('type');
const levelFilter = document.getElementById('level');
const questCards = [...document.querySelectorAll('.quest')];

function filterQuests() {
  const level = Number(levelFilter.value);
  let count = 0;
  for (const card of questCards) {
    const categoryMatches = !typeFilter.value || card.dataset.types.split('、').includes(typeFilter.value);
    const levelMatches = !level || (level >= Number(card.dataset.min) && level <= Number(card.dataset.max));
    card.hidden = !(categoryMatches && levelMatches);
    if (!card.hidden) count++;
  }
  document.getElementById('count').textContent = count ? '顯示 ' + count + ' / 15 個任務' : '沒有符合條件的任務。可調整等級或清除篩選。';
}
typeFilter.addEventListener('change', filterQuests);
levelFilter.addEventListener('change', filterQuests);
document.getElementById('clear').addEventListener('click', () => {
  typeFilter.value = '';
  levelFilter.value = '';
  filterQuests();
});
const awakeningOrder = ['界域','時序','物質','因緣','生息','歸寂'];
const stones = [...document.querySelectorAll('[data-stone]')];
const statusText = document.getElementById('stones-state');
let lit = 0;
for (const stone of stones) {
  stone.addEventListener('click', () => {
    if (stone.dataset.stone !== awakeningOrder[lit]) {
      statusText.textContent = '碑面沒有亮起。已點亮 ' + lit + ' / 6 座，請再讀一次碑文。';
      return;
    }
    stone.disabled = true;
    lit++;
    statusText.textContent = lit === 6 ? '六座石碑全數點亮。覺醒順序為界域、時序、物質、因緣、生息、歸寂。' : '已點亮 ' + lit + ' / 6 座石碑';
  });
}
document.getElementById('restart').addEventListener('click', () => {
  lit = 0;
  for (const stone of stones) stone.disabled = false;
  statusText.textContent = '已點亮 0 / 6 座石碑';
});
