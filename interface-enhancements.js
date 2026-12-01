(() => {
  const settingsDialog = document.getElementById('settingsDialog');
  const profileDialog = document.getElementById('profileDialog');
  const accountButton = document.getElementById('accountButton');
  const accountMenu = document.getElementById('accountMenu');
  const authStorageKey = 'blaze-demo-profile-v1';
  const commentPrefix = 'blaze-episode-comments-v1:';
  let authMode = 'signin';
  let selectedGif = '';

  function getProfile() {
    try { return JSON.parse(localStorage.getItem(authStorageKey) || 'null'); } catch { return null; }
  }
  function updateAccountLabel() {
    const profile = getProfile();
    const label = profile?.username || 'Guest viewer';
    document.getElementById('accountUsername').textContent = label;
    accountButton.textContent = label === 'Guest viewer' ? 'B' : label.slice(0, 1).toUpperCase();
  }
  updateAccountLabel();

  accountButton?.addEventListener('click', (event) => {
    event.stopPropagation();
    accountMenu.hidden = !accountMenu.hidden;
    accountButton.setAttribute('aria-expanded', String(!accountMenu.hidden));
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.account-wrap')) {
      accountMenu.hidden = true;
      accountButton.setAttribute('aria-expanded', 'false');
    }
  });
  accountMenu?.addEventListener('click', (event) => {
    const item = event.target.closest('[data-account-action]');
    if (!item) return;
    accountMenu.hidden = true;
    accountButton.setAttribute('aria-expanded', 'false');
    const action = item.dataset.accountAction;
    if (action === 'profile' || action === 'auth') profileDialog.showModal();
    if (action === 'settings') settingsDialog.showModal();
    if (action === 'history') document.getElementById('watch-history').scrollIntoView({ behavior: 'smooth' });
    if (action === 'list') alert('My List is stored locally in this demo.');
    if (action === 'achievements') alert('Achievements will appear here as you use Blaze TV.');
    if (action === 'username') { document.getElementById('authUsername').focus(); profileDialog.showModal(); }
    if (action === 'signout') { localStorage.removeItem(authStorageKey); updateAccountLabel(); }
  });

  document.querySelectorAll('[data-auth-mode]').forEach((button) => button.addEventListener('click', () => {
    authMode = button.dataset.authMode;
    document.querySelectorAll('[data-auth-mode]').forEach((tab) => tab.classList.toggle('active', tab === button));
    document.getElementById('emailRow').hidden = authMode !== 'signup';
    document.getElementById('authPassword').autocomplete = authMode === 'signup' ? 'new-password' : 'current-password';
    document.getElementById('profileDialogTitle').textContent = authMode === 'signup' ? 'Create profile' : 'Welcome back';
    document.getElementById('authNotice').textContent = 'Demo only: profile data stays in this browser. Real accounts require a secure server and authentication.';
  }));
  document.getElementById('authForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = document.getElementById('authUsername').value.trim();
    if (!username) return;
    localStorage.setItem(authStorageKey, JSON.stringify({ username }));
    document.getElementById('authNotice').textContent = `Signed in locally as ${username}. This demo does not send credentials to a server.`;
    updateAccountLabel();
    setTimeout(() => profileDialog.close(), 550);
  });

  document.getElementById('saveSettings')?.addEventListener('click', () => {
    const settings = { subtitle: document.getElementById('subtitleLanguage').value, notifications: document.getElementById('notificationsEnabled').checked };
    localStorage.setItem('blaze-settings-v1', JSON.stringify(settings));
    settingsDialog.close();
  });
  document.querySelectorAll('[data-account-action="settings"]').forEach((button) => button.addEventListener('click', () => {
    try {
      const settings = JSON.parse(localStorage.getItem('blaze-settings-v1') || '{}');
      if (settings.subtitle) document.getElementById('subtitleLanguage').value = settings.subtitle;
      document.getElementById('notificationsEnabled').checked = Boolean(settings.notifications);
    } catch {}
  }));

  const historyGrid = document.getElementById('watchHistoryGrid');
  historyGrid?.classList.add('watch-history-strip');

  const episodeList = document.getElementById('episodeList');
  function commentKey(episodeId) {
    const title = document.getElementById('watchSeriesTitle')?.textContent || 'title';
    return `${commentPrefix}${encodeURIComponent(title)}:${episodeId}`;
  }
  function readComments(key) { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } }
  function renderEpisodeCommentList(container, key) {
    const comments = readComments(key);
    container.innerHTML = '';
    if (!comments.length) { container.innerHTML = '<small class="episode-comment">Be the first to comment on this episode.</small>'; return; }
    comments.forEach((comment) => {
      const row = document.createElement('div');
      row.className = 'episode-comment';
      row.textContent = `${comment.name}: ${comment.text}`;
      if (comment.gif) {
        const image = document.createElement('img');
        image.src = comment.gif;
        image.alt = 'GIF attached to comment';
        image.loading = 'lazy';
        row.appendChild(image);
      }
      container.appendChild(row);
    });
  }
  function attachEpisodeComments() {
    if (!episodeList) return;
    episodeList.querySelectorAll('.episode-choice').forEach((choice) => {
      if (choice.dataset.commentsReady) return;
      choice.dataset.commentsReady = 'true';
      const episodeId = choice.dataset.episodeId || '1';
      const key = commentKey(episodeId);
      const wrapper = document.createElement('div');
      wrapper.className = 'episode-item';
      choice.parentNode.insertBefore(wrapper, choice);
      wrapper.appendChild(choice);
      const toggle = document.createElement('button');
      toggle.className = 'episode-comment-toggle';
      toggle.type = 'button';
      toggle.textContent = 'Comments · add GIF';
      const panel = document.createElement('div');
      panel.className = 'episode-comments';
      panel.hidden = true;
      const list = document.createElement('div');
      list.className = 'episode-comment-list';
      renderEpisodeCommentList(list, key);
      const form = document.createElement('form');
      form.className = 'episode-comment-form';
      const input = document.createElement('input');
      input.maxLength = 300;
      input.placeholder = 'Comment on this episode...';
      input.setAttribute('aria-label', 'Episode comment');
      const gifInput = document.createElement('input');
      gifInput.placeholder = 'Optional GIF URL (media.giphy.com)';
      gifInput.setAttribute('aria-label', 'Optional GIF URL');
      gifInput.className = 'gif-url-input';
      const gifTools = document.createElement('div');
      gifTools.className = 'gif-tools';
      ['✨', '😂', '🔥'].forEach((gif) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = gif;
        button.title = 'Add reaction';
        button.addEventListener('click', () => { input.value = `${input.value}${input.value ? ' ' : ''}${gif}`; input.focus(); });
        gifTools.appendChild(button);
      });
      const post = document.createElement('button');
      post.type = 'submit';
      post.textContent = 'Post';
      form.append(input, post);
      panel.append(list, gifInput, gifTools, form);
      toggle.addEventListener('click', () => { panel.hidden = !panel.hidden; });
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const text = input.value.trim();
        const rawGif = gifInput.value.trim();
        let safeGif = '';
        try {
          const parsed = new URL(rawGif);
          if (parsed.protocol === 'https:' && (parsed.hostname === 'media.giphy.com' || parsed.hostname === 'i.giphy.com')) safeGif = parsed.href;
        } catch {}
        if (!text && !safeGif) return;
        const profile = getProfile();
        const comments = readComments(key);
        comments.push({ name: profile?.username || 'Guest', text, gif: safeGif, time: Date.now() });
        try { localStorage.setItem(key, JSON.stringify(comments.slice(-30))); } catch {}
        input.value = '';
        gifInput.value = '';
        renderEpisodeCommentList(list, key);
      });
      wrapper.append(toggle, panel);
    });
  }
  const episodeObserver = new MutationObserver(attachEpisodeComments);
  if (episodeList) episodeObserver.observe(episodeList, { childList: true });
  attachEpisodeComments();

  document.getElementById('fullscreenButton')?.addEventListener('click', async () => {
    const frame = document.getElementById('videoPlayer');
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await frame.requestFullscreen();
    } catch { frame?.focus(); }
  });
  document.getElementById('openSourceButton')?.addEventListener('click', () => {
    const src = document.getElementById('videoPlayer')?.src;
    if (src && src !== 'about:blank') window.open(src, '_blank', 'noopener,noreferrer');
  });
  document.getElementById('playerSubtitlePreference')?.addEventListener('change', (event) => {
    try { localStorage.setItem('blaze-subtitle-preference', event.target.value); } catch {}
  });
  try {
    const subtitle = localStorage.getItem('blaze-subtitle-preference');
    if (subtitle) document.getElementById('playerSubtitlePreference').value = subtitle;
  } catch {}

  document.querySelectorAll('[data-popular-sort]').forEach((tab) => tab.addEventListener('click', () => {
    document.querySelectorAll('[data-popular-sort]').forEach((button) => button.setAttribute('aria-selected', String(button === tab)));
    const cards = [...document.querySelectorAll('#popularGrid .series-card')];
    if (tab.dataset.popularSort === 'rating') cards.reverse();
    if (tab.dataset.popularSort === 'trending') cards.sort((a, b) => {
      const rank = (card) => card.dataset.id === 'one-piece' ? 0 : card.dataset.id === 'cyberpunk-edgerunners-season-2' ? 1 : 2;
      return rank(a) - rank(b);
    });
    cards.forEach((card) => document.getElementById('popularGrid').appendChild(card));
  }));
})();
