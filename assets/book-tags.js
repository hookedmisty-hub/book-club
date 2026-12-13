const bookFilter = document.querySelector('.book-filter');

if (bookFilter) {
  const summary = bookFilter.querySelector('summary');
  const search = bookFilter.querySelector('input');
  const buttons = bookFilter.querySelectorAll('button');
  const empty = bookFilter.querySelector('.book-empty');
  const notes = document.querySelectorAll('.archive-entry');

  function updateOptions() {
    const query = search.value.trim().toLocaleLowerCase();
    let hasMatch = false;
    for (const button of buttons) {
      button.hidden = !button.textContent.trim().toLocaleLowerCase().includes(query);
      if (!button.hidden) hasMatch = true;
    }
    empty.hidden = hasMatch;
  }

  function selectBook(selected) {
    const book = selected.dataset.book;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    for (const note of notes) {
      note.hidden = book !== undefined && note.dataset.book !== book;
    }
    summary.textContent = book === undefined ? '按书名筛选' : selected.textContent.trim();
    bookFilter.open = false;
    summary.focus();
  }

  search.addEventListener('input', updateOptions);
  search.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      const firstMatch = bookFilter.querySelector('button:not([hidden])');
      if (firstMatch) firstMatch.click();
    }
  });
  bookFilter.addEventListener('click', (event) => {
    const selected = event.target.closest('button');
    if (selected) selectBook(selected);
  });
  bookFilter.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && bookFilter.open) {
      bookFilter.open = false;
      summary.focus();
    }
  });
  bookFilter.addEventListener('toggle', () => {
    if (bookFilter.open) {
      search.value = '';
      updateOptions();
      search.focus();
    }
  });
  bookFilter.hidden = false;
}
