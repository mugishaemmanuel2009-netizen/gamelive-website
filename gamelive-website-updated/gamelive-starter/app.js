const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');

function openPreview(title, message) {
  modalTitle.textContent = title;
  modalText.textContent = message;
  modal.hidden = false;
}

document.querySelectorAll('.watch-btn').forEach((button) => {
  button.addEventListener('click', () => {
    openPreview(button.dataset.match, 'This is a design preview, not a real live stream yet. In the next development stage, we will connect the player to a live video room with game audio.');
  });
});

document.getElementById('hostButton').addEventListener('click', () => {
  openPreview('Start broadcasting', 'The broadcast feature will be connected after we build the streaming service and the Android screen-broadcasting app. Your camera will not be needed.');
});

function closePreview() { modal.hidden = true; }
document.getElementById('closeModal').addEventListener('click', closePreview);
document.getElementById('modalOk').addEventListener('click', closePreview);
modal.addEventListener('click', (event) => { if (event.target === modal) closePreview(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closePreview(); });

// Team registration and local prototype data. Teams are stored in this browser only.
const STORAGE_KEY = 'gamelive-teams-v1';
const teamForm = document.getElementById('teamForm');
const teamNameInput = document.getElementById('teamName');
const managerInput = document.getElementById('managerName');
const gameInput = document.getElementById('teamGame');
const logoInput = document.getElementById('teamLogo');
const logoPreview = document.getElementById('logoPreview');
const formMessage = document.getElementById('formMessage');
const teamGrid = document.getElementById('teamGrid');
const rankingBody = document.getElementById('rankingBody');
const rankingGame = document.getElementById('rankingGame');

function loadTeams() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}
let teams = loadTeams();
let selectedLogo = '';

function saveTeams() { localStorage.setItem(STORAGE_KEY, JSON.stringify(teams)); }
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
}
function showMessage(message, isError = false) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${isError ? 'error' : 'success'}`;
}

logoInput.addEventListener('change', () => {
  const file = logoInput.files && logoInput.files[0];
  selectedLogo = '';
  if (!file) {
    logoPreview.innerHTML = '<span>LOGO</span>';
    return;
  }
  if (!file.type.startsWith('image/')) {
    showMessage('Please choose an image file for the team logo.', true);
    logoInput.value = '';
    return;
  }
  if (file.size > 2 * 1024 * 1024) {
    showMessage('Please use a logo smaller than 2 MB.', true);
    logoInput.value = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      const size = 320;
      const scale = Math.min(1, size / Math.max(image.width, image.height));
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext('2d');
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      selectedLogo = canvas.toDataURL('image/webp', 0.82);
      logoPreview.innerHTML = `<img src="${selectedLogo}" alt="Selected team logo">`;
    };
    image.onerror = () => showMessage('That image could not be opened. Please choose another logo.', true);
    image.src = String(reader.result);
  };
  reader.readAsDataURL(file);
});

teamForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = teamNameInput.value.trim();
  const manager = managerInput.value.trim();
  const game = gameInput.value;
  if (!name || !manager || !game) {
    showMessage('Complete all required fields before registering.', true);
    return;
  }
  const duplicate = teams.some(team => team.name.toLocaleLowerCase() === name.toLocaleLowerCase());
  if (duplicate) {
    showMessage('That team name is already registered. Please choose a different name.', true);
    teamNameInput.focus();
    return;
  }
  if (!selectedLogo) {
    showMessage('Please upload a team logo before registering.', true);
    return;
  }
  teams.push({
    id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    name, manager, game, logo: selectedLogo,
    played: 0, wins: 0, draws: 0, losses: 0, points: 0
  });
  saveTeams();
  teamForm.reset();
  selectedLogo = '';
  logoPreview.innerHTML = '<span>LOGO</span>';
  showMessage(`${name} has been registered successfully.`);
  renderTeams();
  renderRanking();
});

function renderTeams() {
  document.getElementById('teamCount').textContent = teams.length;
  if (!teams.length) {
    teamGrid.innerHTML = '<div class="empty-state">No teams registered yet. Be the first to create a team.</div>';
    return;
  }
  teamGrid.innerHTML = teams.map(team => `
    <article class="registered-team">
      <div class="registered-logo">${team.logo ? `<img src="${team.logo}" alt="${escapeHTML(team.name)} logo">` : `<span>${escapeHTML(initials(team.name))}</span>`}</div>
      <div class="registered-info"><h3>${escapeHTML(team.name)}</h3><p>Manager: ${escapeHTML(team.manager)}</p><span class="game-chip">${escapeHTML(team.game)}</span></div>
    </article>`).join('');
}

function renderRanking() {
  const game = rankingGame.value;
  const gameTeams = teams.filter(team => team.game === game)
    .sort((a, b) => b.points - a.points || b.wins - a.wins || a.name.localeCompare(b.name));
  if (!gameTeams.length) {
    rankingBody.innerHTML = `<tr><td colspan="7" class="ranking-empty">No ${escapeHTML(game)} teams registered yet.</td></tr>`;
    return;
  }
  rankingBody.innerHTML = gameTeams.map((team, index) => `
    <tr><td class="rank-number">${index + 1}</td>
    <td><span class="rank-team">${team.logo ? `<img src="${team.logo}" alt="">` : `<span class="rank-initials">${escapeHTML(initials(team.name))}</span>`}<b>${escapeHTML(team.name)}</b></span></td>
    <td>${team.played || 0}</td><td>${team.wins || 0}</td><td>${team.draws || 0}</td><td>${team.losses || 0}</td><td class="points-cell">${team.points || 0}</td></tr>`).join('');
}
rankingGame.addEventListener('change', renderRanking);
renderTeams();
renderRanking();
