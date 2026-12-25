// Keep the homepage preview from showing past performances.
const showToday = new Date();
showToday.setHours(0, 0, 0, 0);
document.querySelectorAll('[data-show-date]').forEach((show) => {
  const [year, month, day] = show.dataset.showDate.split('-').map(Number);
  if (new Date(year, month - 1, day) < showToday) show.remove();
});
const homeShowList = document.querySelector('.warm-show-list');
if (homeShowList && !homeShowList.children.length) {
  const message = document.createElement('p');
  message.textContent = 'More dates coming soon. Check back for the next show.';
  homeShowList.appendChild(message);
}

// Keep the first few dates easy to scan. Expand the same list without navigating away.
if (homeShowList) {
  const shows = [...homeShowList.querySelectorAll('[data-show-date]')];
  const previewCount = 4;
  if (shows.length > previewCount) {
    homeShowList.id = 'home-show-list';
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'warm-button ux-show-more';
    more.setAttribute('aria-controls', homeShowList.id);
    let expanded = false;
    const render = () => {
      shows.slice(previewCount).forEach(show => { show.hidden = !expanded; });
      more.setAttribute('aria-expanded', String(expanded));
      more.textContent = expanded ? 'Show fewer dates' : 'Show all ' + shows.length + ' dates';
    };
    more.addEventListener('click', () => {
      expanded = !expanded;
      render();
      if (expanded) {
        // Focus the first newly disclosed venue so keyboard navigation follows the expanded list.
        const firstNew = shows[previewCount].querySelector('a');
        firstNew?.focus({ preventScroll: true });
        shows[previewCount].scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    });
    homeShowList.after(more);
    render();
  }
}
