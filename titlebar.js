(() => {
  'use strict';
  const root = document.documentElement;
  const selector = 'meta[name="theme-color" i]';
  const options = { childList: true, subtree: true, attributes: true, attributeFilter: ['content', 'name', 'media'] };
  const observer = new MutationObserver(records => {
    const relevant = records.some(record => {
      if (record.type === 'attributes') return record.target.matches?.(selector);
      return [...record.addedNodes, ...record.removedNodes].some(node =>
        node.nodeType === 1 && (node.matches('head, meta') || node.querySelector(selector)));
    });
    if (relevant) apply();
  });
  function apply() {
    const color = root.getAttribute('data-k24-style') === 'hud' ? '#0c0c0c' : '#121212';
    observer.disconnect();
    try {
      if (!document.head) return;
      let tags = [...document.head.querySelectorAll(selector)];
      if (!tags.length) {
        const tag = document.createElement('meta');
        tag.name = 'theme-color';
        tag.content = color;
        document.head.appendChild(tag);
        tags = [tag];
      }
      for (const tag of tags) {
        if (tag.content !== color) tag.content = color;
      }
    } finally { observer.observe(document, options); }
  }
  apply();
  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['data-k24-style'] });
})();

