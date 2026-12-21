// Theme toggle (follows the device by default), copy-email button, footer year.
{
  const root = document.documentElement;
  const btn = document.getElementById('theme');
  const dark = () => root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;

  btn.addEventListener('click', () => {
    const next = dark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  const copy = document.getElementById('copy');
  copy.addEventListener('click', async () => {
    const addr = document.getElementById('mail').textContent.trim();
    try {
      await navigator.clipboard.writeText(addr);
      copy.textContent = 'Copied';
    } catch (e) {
      copy.textContent = 'Select the address above';
    }
    setTimeout(() => { copy.textContent = 'Copy address'; }, 2200);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
}
