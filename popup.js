const report = document.querySelector('#report');
const status = document.querySelector('#status');
const inputs = ['titles', 'style', 'accent', 'motion', 'unfocused', 'cursor'].map(id => document.getElementById(id));
let settings = K24.defaults;
function render() {
  for (const input of inputs) {
    if (input.type === 'checkbox') input.checked = settings[input.id];
    else input.value = settings[input.id];
  }
  document.querySelector('#hud').hidden = settings.style !== 'hud';
  document.querySelector('#unfocused').disabled = !settings.motion;
  K24.apply(document.documentElement, settings);
}
chrome.storage.local.get(K24.key).then(values => {
  settings = K24.normalize(values[K24.key]);
  render();
  for (const input of inputs) input.addEventListener('change', async () => {
    settings = { ...settings, [input.id]: input.type === 'checkbox' ? input.checked : input.value };
    render();
    try { await chrome.storage.local.set({ [K24.key]: settings }); status.textContent = 'Saved. Applied to open Keep tabs.'; }
    catch { status.textContent = 'Could not save. Reopen the popup and try again.'; }
  });
}).catch(() => { status.textContent = 'Could not read preferences. Reopen the popup and try again.'; });
document.querySelector('#inspect').addEventListener('click', async () => {
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const data = await chrome.tabs.sendMessage(tab.id, { type: 'k24-layout-report' });
    report.value = JSON.stringify(data, null, 2);
    document.querySelector('#copy').disabled = false;
    status.textContent = 'Report ready. Copy it and paste it into this chat.';
  } catch {
    status.textContent = 'Refresh the Keep tab, open a note, and try again.';
  }
});
document.querySelector('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(report.value); status.textContent = 'Copied. Paste the report into this chat.'; }
  catch { report.focus(); report.select(); status.textContent = 'Press Ctrl+C to copy the selected report.'; }
});

