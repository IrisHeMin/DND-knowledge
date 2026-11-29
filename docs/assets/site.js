'use strict';
document.getElementById('theme-toggle').addEventListener('click', () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  document.getElementById('theme-toggle').setAttribute('aria-label',
    root.dataset.theme === 'dark' ? '切换到浅色主题' : '切换到深色主题');
});
const search = document.getElementById('search');
if (search) {
  const cards = [...document.querySelectorAll('.card')];
  const status = document.getElementById('search-status');
  const empty = document.getElementById('empty');
  search.addEventListener('input', () => {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const match = terms.every(term => card.dataset.search.includes(term));
      card.hidden = !match;
      if (match) count++;
    }
    for (const stage of document.querySelectorAll('.stage'))
      stage.hidden = ![...stage.querySelectorAll('.card')].some(card => !card.hidden);
    status.textContent = terms.length ? `找到 ${count} 期相关内容` : '共 9 期 · 可搜索完整正文中的概念和场景';
    empty.hidden = count !== 0;
  });
}
const zoomButton = document.getElementById('diagram-zoom');
if (zoomButton) {
  const modal = document.getElementById('diagram-modal');
  zoomButton.addEventListener('click', () => modal.showModal());
  document.getElementById('diagram-close').addEventListener('click', () => modal.close());
}
function revealHash() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  const childDetail = target.querySelector(':scope > details');
  if (childDetail) childDetail.open = true;
  for (let parent = target.parentElement; parent; parent = parent.parentElement)
    if (parent.tagName === 'DETAILS') parent.open = true;
  requestAnimationFrame(() => target.scrollIntoView());
}
window.addEventListener('hashchange', revealHash);
document.querySelectorAll('a[href^="#"]').forEach(link =>
  link.addEventListener('click', () => {
    if (link.hash === location.hash) revealHash();
  }));
revealHash();
