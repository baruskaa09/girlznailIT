const toggleButton = document.getElementById('toggleMenu');
const branchButton = document.getElementById('branchButton');
const aboutButton = document.getElementById('aboutButton');
const openingHoursButton = document.getElementById('openingHoursButton');
const humanMenuButton = document.getElementById('humanMenuButton');
const dogMenuButton = document.getElementById('dogMenuButton');
const matchaMenu = document.getElementById('matchaMenu');
const humanMenu = document.getElementById('humanMenu');
const dogMenu = document.getElementById('dogMenu');
const infoPanel = document.getElementById('infoPanel');
const branchContent = document.getElementById('branchContent');
const aboutContent = document.getElementById('aboutContent');
const hoursPanel = document.getElementById('hoursPanel');

toggleButton.addEventListener('click', () => {
  matchaMenu.classList.toggle('hidden');
  toggleButton.textContent = matchaMenu.classList.contains('hidden') ? 'Zobrazit menu' : 'Skrýt menu';
});

branchButton.addEventListener('click', () => {
  infoPanel.classList.remove('hidden');
  branchContent.classList.remove('hidden');
  aboutContent.classList.add('hidden');
});

aboutButton.addEventListener('click', () => {
  infoPanel.classList.remove('hidden');
  aboutContent.classList.remove('hidden');
  branchContent.classList.add('hidden');
});

openingHoursButton.addEventListener('click', () => {
  hoursPanel.classList.toggle('hidden');
});

humanMenuButton.addEventListener('click', () => {
  humanMenu.classList.remove('hidden');
  dogMenu.classList.add('hidden');
  humanMenuButton.classList.add('active');
  dogMenuButton.classList.remove('active');
});

dogMenuButton.addEventListener('click', () => {
  dogMenu.classList.remove('hidden');
  humanMenu.classList.add('hidden');
  dogMenuButton.classList.add('active');
  humanMenuButton.classList.remove('active');
});
