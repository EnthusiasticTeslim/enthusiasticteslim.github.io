// Light/dark switch. Without a saved choice, the page follows the device setting.
{
  const root = document.documentElement;
  const button = document.getElementById('theme-toggle');
  const device = matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : device.matches;
  const label = () => { button.textContent = isDark() ? 'Light mode' : 'Dark mode'; };

  button.addEventListener('click', () => {
    root.dataset.theme = isDark() ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    label();
  });
  device.addEventListener('change', label);
  label();
  button.hidden = false;
}

// Fade the bottom of a scroll box while there is more to read
const boxes = [...document.querySelectorAll('.scroll')];
const fade = box => box.classList.toggle('more', box.scrollHeight - box.scrollTop - box.clientHeight > 4);
{
  const resized = new ResizeObserver(entries => entries.forEach(e => fade(e.target)));
  for (const box of boxes) {
    box.addEventListener('scroll', () => fade(box), { passive: true });
    resized.observe(box);
    fade(box);
  }
}

// Topic buttons for publications, built from the headings in the page.
// Without JavaScript, every topic is listed in the same scroll box.
{
  const bar = document.getElementById('topics');
  const papers = document.getElementById('papers');
  const groups = [...papers.querySelectorAll('.group')];
  const buttons = groups.map(group => {
    const button = document.createElement('button');
    const count = document.createElement('span');
    button.type = 'button';
    count.textContent = group.querySelectorAll('li').length;
    button.append(group.querySelector('h3').textContent, count);
    button.addEventListener('click', () => show(group));
    bar.append(button);
    return button;
  });
  const show = chosen => {
    groups.forEach((group, i) => {
      group.hidden = group !== chosen;
      buttons[i].setAttribute('aria-pressed', group === chosen);
    });
    papers.scrollTop = 0;
    fade(papers);
  };
  bar.hidden = false;
  show(groups[0]);
}
