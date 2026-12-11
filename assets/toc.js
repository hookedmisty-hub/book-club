const toc = document.querySelector('#note-toc');
const headings = document.querySelectorAll('#note-body h2[id]');

if (headings.length > 0) {
  const list = toc.querySelector('ol');
  for (const heading of headings) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = heading.textContent;
    item.append(link);
    list.append(item);
  }

  const desktop = window.matchMedia('(min-width: 55rem)');
  const setDefault = () => { toc.open = desktop.matches; };
  desktop.addEventListener('change', setDefault);
  setDefault();
  toc.hidden = false;
}
