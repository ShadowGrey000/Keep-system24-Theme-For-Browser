// Mirrors the saved preferences onto <html>; the stylesheets and hud.js follow them.
(() => {
  'use strict';
  const root = document.documentElement;
  let changed = false;
  // Defaults first, so notes are already covered while storage is being read.
  K24.apply(root, K24.defaults);
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes[K24.key]) return;
    changed = true;
    K24.apply(root, K24.normalize(changes[K24.key].newValue));
  });
  chrome.storage.local.get(K24.key).then(values => {
    if (!changed) K24.apply(root, K24.normalize(values[K24.key]));
  }).catch(() => {});

  // Moving through notes with the keyboard uncovers the focused one. Closing a
  // note also returns focus to its card, which must not leave it uncovered.
  addEventListener('keydown', event => {
    if (event.key === 'Escape') root.removeAttribute('data-k24-keys');
    else if (/^(Tab|Arrow\w+|[jk])$/i.test(event.key)) root.setAttribute('data-k24-keys', '');
  }, true);
  addEventListener('pointerdown', () => root.removeAttribute('data-k24-keys'), true);
})();
