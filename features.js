(() => {
  const featured = [
    { id: 'cyberpunk-edgerunners-season-2', title: 'Cyberpunk: Edgerunners Season 2', subtitle: 'FEATURED SERIES · NEW SEASON', image: 'https://thumb.wikimedia.org/wikipedia/en/thumb/7/7a/Cyberpunk_Edgerunners_2_poster.jpg/250px-Cyberpunk_Edgerunners_2_poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail', rating: '9.0', genres: ['Action', 'Sci-Fi', 'Drama'], description: 'Night City has a new story. Open the featured series to choose an episode.' },
    { id: 'bleach', title: 'Bleach: Thousand-Year Blood War — The Calamity', subtitle: 'FEATURED SERIES', image: 'https://variety.com/wp-content/uploads/2026/06/Bleach.jpg', rating: '9.2', genres: ['Action', 'Adventure', 'Fantasy'], description: 'The final battle draws closer as Soul Reapers face a new threat.' },
    { id: 'one-piece', title: 'One Piece', subtitle: 'FEATURED SERIES · TOP AIRING', image: 'https://thumb.wikimedia.org/wikipedia/en/thumb/e/e0/The_One_Piece_Poster.jpg/250px-The_One_Piece_Poster.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail', rating: '9.8', genres: ['Action', 'Adventure', 'Comedy'], description: 'Set sail with Luffy and the Straw Hat crew on their grand adventure.' },
    { id: 'steel-ball-run-stage-1', title: 'Steel Ball Run — Stage 1', subtitle: 'FEATURED SERIES · NEW', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqT_FtaiDmU-7ztW9APaOlWhtCRdxXOzW8A9abeDCM-wRI0xEnN1eriY86:https://us.oricon-group.com/upimg/detail/4000/4396/img660/Jojo-part7-SteelBallRun%2520(1).jpg&s=10', rating: '8.8', genres: ['Action', 'Adventure'], description: 'Join the cross-country race in JoJo’s Bizarre Adventure: Steel Ball Run.' }
  ];
  const genres = ['Action', 'Adventure', 'Comedy', 'Drama', 'Ecchi', 'Fantasy', 'Horror', 'Mahou Shoujo', 'Mecha', 'Music', 'Mystery', 'Psychological', 'Romance', 'Sci-Fi', 'Sports', 'Supernatural', 'Thriller'];
  const genreMap = {
    'bleach': ['Action', 'Adventure', 'Fantasy', 'Supernatural'], 'black-clover': ['Action', 'Adventure', 'Fantasy'],
    'beerus': ['Action', 'Adventure', 'Comedy', 'Sci-Fi'], 'jujutsu-kaisen-season-3': ['Action', 'Drama', 'Supernatural'],
    'one-piece': ['Action', 'Adventure', 'Comedy', 'Drama'], 'cyberpunk-edgerunners-season-2': ['Action', 'Drama', 'Sci-Fi'],
    'steel-ball-run-stage-1': ['Action', 'Adventure'], 'steel-ball-run-stages-2-3': ['Action', 'Adventure'],
    'avengers-endgame': ['Action', 'Adventure', 'Sci-Fi'], 'spider-man-brand-new-day': ['Action', 'Adventure', 'Sci-Fi'],
    'the-odyssey': ['Adventure', 'Drama', 'Fantasy']
  };
  const indexById = (id) => [...document.querySelectorAll('.series-card[data-id]')].find((card) => card.dataset.id === id);
  let slide = 0;
  let activeGenre = '';

  function selectFeatured(index) {
    slide = (index + featured.length) % featured.length;
    const item = featured[slide];
    const hero = document.querySelector('.hero');
    hero.style.backgroundImage = `linear-gradient(90deg, rgba(7,8,12,.94) 0%, rgba(7,8,12,.68) 43%, rgba(7,8,12,.12) 100%), url("${item.image}")`;
    hero.style.backgroundPosition = 'center';
    hero.style.backgroundSize = 'cover';
    document.getElementById('heroEyebrow').textContent = item.subtitle;
    document.getElementById('heroTitle').textContent = item.title;
    document.getElementById('heroDescription').textContent = item.description;
    document.getElementById('heroMeta').innerHTML = `<span class="meta-pill">TV</span><span>•</span><span>${item.genres.join(' · ')}</span><span>•</span><span>★ ${item.rating}</span>`;
    document.getElementById('featuredCounter').textContent = `${slide + 1} / ${featured.length}`;
    document.getElementById('featuredWatchButton').onclick = () => indexById(item.id)?.click();
  }
  document.getElementById('featuredPrevious')?.addEventListener('click', () => selectFeatured(slide - 1));
  document.getElementById('featuredNext')?.addEventListener('click', () => selectFeatured(slide + 1));
  document.addEventListener('keydown', (event) => {
    if (event.target instanceof HTMLElement && ['INPUT', 'TEXTAREA'].includes(event.target.tagName)) return;
    if (event.key === 'ArrowLeft') selectFeatured(slide - 1);
    if (event.key === 'ArrowRight') selectFeatured(slide + 1);
  });
  selectFeatured(0);

  const genreList = document.getElementById('genreList');
  genreList.innerHTML = genres.map((genre) => `<button class="genre-chip" type="button" data-genre="${genre}" aria-pressed="false">${genre}</button>`).join('');
  function applyGenreFilter() {
    document.querySelectorAll('.series-card[data-id]').forEach((card) => {
      const passesGenre = !activeGenre || (genreMap[card.dataset.id] || []).includes(activeGenre);
      card.hidden = !passesGenre;
    });
  }
  function filterGenre(genre) {
    activeGenre = activeGenre === genre ? '' : genre;
    genreList.querySelectorAll('.genre-chip').forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.genre === activeGenre)));
    applyGenreFilter();
  }
  genreList.addEventListener('click', (event) => {
    const chip = event.target.closest('.genre-chip');
    if (chip) filterGenre(chip.dataset.genre);
  });
  document.querySelectorAll('[data-genre-scroll]').forEach((button) => button.addEventListener('click', () => genreList.scrollBy({ left: button.dataset.genreScroll === 'right' ? 350 : -350, behavior: 'smooth' })));
  document.getElementById('catalogSearch')?.addEventListener('input', () => requestAnimationFrame(applyGenreFilter));

  const historyGrid = document.getElementById('watchHistoryGrid');
  const historyKey = 'blaze-watch-history-v1';
  function readHistory() { try { return JSON.parse(localStorage.getItem(historyKey) || '[]'); } catch { return []; } }
  function renderHistory() {
    if (!historyGrid) return;
    const history = readHistory();
    if (!history.length) { historyGrid.innerHTML = '<p class="empty-state">Your played episodes will appear here.</p>'; return; }
    historyGrid.innerHTML = history.map((entry) => `<button class="history-entry" type="button" data-history-id="${entry.id}"><img src="${entry.image}" alt="" loading="lazy"><span class="history-copy"><strong>${entry.title}</strong><small>${entry.episode}</small></span><span class="history-time">${new Date(entry.time).toLocaleDateString()}</span></button>`).join('');
    historyGrid.querySelectorAll('.history-entry').forEach((button) => button.addEventListener('click', () => indexById(button.dataset.historyId)?.click()));
  }
  function saveHistory() {
    const title = document.getElementById('watchSeriesTitle')?.textContent;
    const videoLabel = document.getElementById('videoTitle')?.textContent;
    if (!title || !videoLabel || videoLabel.startsWith('Select ')) return;
    const card = [...document.querySelectorAll('.series-card[data-id]')].find((item) => item.querySelector('strong')?.textContent === title);
    const id = card?.dataset.id || '';
    const image = card?.querySelector('.series-poster')?.style.backgroundImage.match(/url\(["']?(.*?)['"]?\)/)?.[1] || featured.find((item) => item.id === id)?.image || '';
    const items = readHistory().filter((entry) => !(entry.title === title && entry.episode === videoLabel));
    items.unshift({ id, title, episode: videoLabel.replace(`${title} — `, ''), image, time: Date.now() });
    try { localStorage.setItem(historyKey, JSON.stringify(items.slice(0, 12))); } catch (error) { console.warn('Could not save watch history', error); }
    renderHistory();
  }
  document.getElementById('episodeList')?.addEventListener('click', (event) => { if (event.target.closest('.episode-choice')) setTimeout(saveHistory, 0); });
  document.getElementById('clearHistory')?.addEventListener('click', () => { localStorage.removeItem(historyKey); renderHistory(); });
  renderHistory();

  const settingsDialog = document.getElementById('profileDialog');
  const notificationsDialog = document.getElementById('notificationsDialog');
  const settingsKey = 'blaze-settings-v1';
  const commentKey = 'blaze-comments-v1';
  document.getElementById('profileButton')?.addEventListener('click', () => settingsDialog?.showModal());
  document.getElementById('notificationsButton')?.addEventListener('click', () => notificationsDialog?.showModal());
  document.getElementById('moonModeButton')?.addEventListener('click', (event) => {
    const active = document.body.classList.toggle('moon-mode');
    event.currentTarget.setAttribute('aria-pressed', String(active));
    try { localStorage.setItem('blaze-moon-mode', String(active)); } catch {}
  });
  if (localStorage.getItem('blaze-moon-mode') === 'true') {
    document.body.classList.add('moon-mode');
    document.getElementById('moonModeButton')?.setAttribute('aria-pressed', 'true');
  }
  document.getElementById('skipPreferenceButton')?.addEventListener('click', (event) => {
    const enabled = event.currentTarget.getAttribute('aria-pressed') !== 'true';
    event.currentTarget.setAttribute('aria-pressed', String(enabled));
    event.currentTarget.textContent = `Auto-skip intro/outro: ${enabled ? 'On' : 'Off'}`;
    localStorage.setItem('blaze-auto-skip', String(enabled));
  });
  const skipSetting = localStorage.getItem('blaze-auto-skip') === 'true';
  const skipButton = document.getElementById('skipPreferenceButton');
  if (skipButton && skipSetting) { skipButton.setAttribute('aria-pressed', 'true'); skipButton.textContent = 'Auto-skip intro/outro: On'; }

  document.getElementById('saveSettings')?.addEventListener('click', () => {
    const settings = { name: document.getElementById('profileName').value.trim(), subtitle: document.getElementById('subtitleLanguage').value, notifications: document.getElementById('notificationsEnabled').checked };
    localStorage.setItem(settingsKey, JSON.stringify(settings));
    settingsDialog?.close();
  });
  try {
    const settings = JSON.parse(localStorage.getItem(settingsKey) || '{}');
    if (settings.name) document.getElementById('profileName').value = settings.name;
    if (settings.subtitle) document.getElementById('subtitleLanguage').value = settings.subtitle;
    document.getElementById('notificationsEnabled').checked = Boolean(settings.notifications);
  } catch {}
  document.getElementById('notificationsEnabled')?.addEventListener('change', (event) => {
    document.getElementById('notificationMessage').textContent = event.currentTarget.checked ? 'Notifications are enabled for this browser profile.' : 'Notifications are disabled.';
  });

  function renderComments() {
    const target = document.getElementById('commentsList');
    if (!target) return;
    let comments = [];
    try { comments = JSON.parse(localStorage.getItem(commentKey) || '[]'); } catch {}
    target.innerHTML = comments.length ? comments.slice(0, 30).map((comment) => `<article class="comment-card"><strong>${comment.name || 'Virginia viewer'}</strong><p>${comment.text}</p><small>${new Date(comment.time).toLocaleString()}</small></article>`).join('') : '<p class="empty-state">No comments yet.</p>';
  }
  document.getElementById('commentForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.getElementById('commentInput');
    const settings = JSON.parse(localStorage.getItem(settingsKey) || '{}');
    const comments = JSON.parse(localStorage.getItem(commentKey) || '[]');
    comments.unshift({ name: settings.name || 'Virginia viewer', text: input.value.trim(), time: Date.now() });
    localStorage.setItem(commentKey, JSON.stringify(comments.slice(0, 30)));
    input.value = '';
    renderComments();
  });
  renderComments();
})();
