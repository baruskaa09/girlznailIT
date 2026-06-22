// Main navigation tabs
const navTabs = document.querySelectorAll('.nav-tab');
const tabContents = document.querySelectorAll('.tab-content');

navTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active from all tabs and contents
    navTabs.forEach(t => t.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active'));
    
    // Add active to clicked tab
    tab.classList.add('active');
    
    // Show corresponding content
    const tabName = tab.getAttribute('data-tab');
    const content = document.getElementById(tabName);
    if (content) {
      content.classList.add('active');
    }
  });
});

// Menu sub-tabs (human/dog)
const humanMenuButton = document.getElementById('humanMenuButton');
const dogMenuButton = document.getElementById('dogMenuButton');
const humanMenu = document.getElementById('humanMenu');
const dogMenu = document.getElementById('dogMenu');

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

// Opening hours toggle
const openingHoursButton = document.getElementById('openingHoursButton');
const hoursPanel = document.getElementById('hoursPanel');

if (openingHoursButton) {
  openingHoursButton.addEventListener('click', () => {
    hoursPanel.classList.toggle('hidden');
  });
}

// Booking form
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('nameInput').value;
  const email = document.getElementById('emailInput').value;
  const date = document.getElementById('dateInput').value;
  const time = document.getElementById('timeInput').value;
  alert(`Děkujeme, ${name}! Vaše rezervace na ${date} v ${time} byla přijata. Potvrzení pošleme na ${email}.`);
});
