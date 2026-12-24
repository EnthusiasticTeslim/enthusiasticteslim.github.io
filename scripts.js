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
