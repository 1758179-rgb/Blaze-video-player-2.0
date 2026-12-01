(() => {
  const search = document.getElementById('catalogSearch');
  const searchForm = document.getElementById('searchForm');
  const searchButton = document.getElementById('searchButton');
  const genreList = document.getElementById('genreList');
  const genreKey = 'genre';
  const queryKey = 'q';

  function updateUrl() {
    const url = new URL(window.location.href);
    const query = search?.value.trim() || '';
    const activeGenre = genreList?.querySelector('.genre-chip[aria-pressed="true"]')?.dataset.genre || '';
    if (query) url.searchParams.set(queryKey, query); else url.searchParams.delete(queryKey);
    if (activeGenre) url.searchParams.set(genreKey, activeGenre.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
    else url.searchParams.delete(genreKey);
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }

  function applyGenreAndSearch() {
    const activeGenre = genreList?.querySelector('.genre-chip[aria-pressed="true"]')?.dataset.genre || '';
    document.querySelectorAll('.series-card[data-id]').forEach((card) => {
      const passesGenre = !activeGenre || card.textContent.toLowerCase().includes(activeGenre.toLowerCase());
      card.hidden = !passesGenre;
    });
    updateUrl();
  }

  // app.js handles title searching. This layer keeps genre selection in sync with refreshed results.
  search?.addEventListener('input', () => requestAnimationFrame(() => {
    applyGenreAndSearch();
    updateUrl();
  }));
  searchForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (typeof setSearch === 'function') setSearch(search.value);
    requestAnimationFrame(() => { applyGenreAndSearch(); updateUrl(); });
  });
  searchButton?.addEventListener('click', () => search?.focus());
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      search?.focus();
    }
  });
  genreList?.addEventListener('click', (event) => {
    if (event.target.closest('.genre-chip')) requestAnimationFrame(applyGenreAndSearch);
  });

  // Restore search and genre filters from a shareable, human-readable query string.
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get(queryKey) || '';
  if (search && initialQuery) {
    search.value = initialQuery;
    if (typeof setSearch === 'function') setSearch(initialQuery);
  }
  const initialGenre = params.get(genreKey);
  if (initialGenre) {
    requestAnimationFrame(() => {
      const chip = [...(genreList?.querySelectorAll('.genre-chip') || [])].find((item) => item.dataset.genre.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') === initialGenre);
      chip?.click();
    });
  }
})();
