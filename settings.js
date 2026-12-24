// Preferences shared by the Keep page and the popup.
(() => {
  'use strict';
  const accents = ['cyan', 'red', 'green', 'purple', 'amber'];
  const defaults = { style: 'classic', accent: 'cyan', motion: true, unfocused: true, cursor: true, titles: true };
  function normalize(values) {
    const saved = values || {};
    return {
      style: saved.style === 'hud' ? 'hud' : 'classic',
      accent: accents.includes(saved.accent) ? saved.accent : defaults.accent,
      motion: saved.motion !== false,
      unfocused: saved.unfocused !== false,
      cursor: saved.cursor !== false,
      titles: saved.titles !== false
    };
  }
  function apply(root, settings) {
    root.setAttribute('data-k24-style', settings.style);
    root.setAttribute('data-k24-accent', settings.accent);
    root.toggleAttribute('data-k24-motion', settings.motion);
    root.toggleAttribute('data-k24-unfocused', settings.unfocused);
    root.toggleAttribute('data-k24-cursor', settings.cursor);
    root.toggleAttribute('data-k24-titles', settings.titles);
  }
  globalThis.K24 = { key: 'keepSystem24', defaults, normalize, apply };
})();
