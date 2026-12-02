const filters = document.querySelector('.filters');
const cards = Array.from(document.querySelectorAll('.card'));
const filterStatus = document.querySelector('#filter-status');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const selected = event.target.closest('button[data-filter]');
  if (!selected) return;

  filters.querySelectorAll('button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button === selected));
  });

  const category = selected.dataset.filter;
  cards.forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  });
  filterStatus.textContent = '当前展示 ' + cards.filter((card) => !card.hidden).length + ' 件作品';
});

const dialog = document.querySelector('#project-dialog');
const title = document.querySelector('#project-title');
const category = document.querySelector('#project-category');
const content = document.querySelector('#project-content');

if (typeof dialog.showModal === 'function') {
  const projects = new Map(cards.map((card) => {
    const link = card.querySelector('[data-project]');
    return [link.dataset.project, card];
  }));
  let trigger;

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-project]');
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const project = projects.get(link.dataset.project);
    if (!project) return;

    event.preventDefault();
    title.textContent = project.querySelector('h3').textContent;
    category.textContent = project.querySelector('.card-caption p').textContent;
    content.replaceChildren(project.querySelector('template').content.cloneNode(true));
    trigger = link;
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  dialog.addEventListener('close', () => {
    content.replaceChildren();
    trigger?.focus();
  });
}
