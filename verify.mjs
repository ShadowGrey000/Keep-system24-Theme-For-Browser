import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const read = name => fs.readFileSync(path.join(dir, name), 'utf8').replace(/\r\n/g, '\n');
const manifest = JSON.parse(read('manifest.json'));
const [content] = manifest.content_scripts;

// The extension stays limited to Keep, with only the permissions it documents.
assert.deepEqual(manifest.permissions, ['activeTab', 'storage']);
assert.equal(manifest.host_permissions, undefined);
assert.equal(manifest.background, undefined);
assert.deepEqual(content.matches, ['https://keep.google.com/*']);
assert.deepEqual(manifest.web_accessible_resources, [{ resources: ['hud/*.webp'], matches: ['https://keep.google.com/*'] }]);
const scripts = [...content.js, 'popup.js'];
for (const name of [...scripts, ...content.css, 'popup.html']) assert(fs.existsSync(path.join(dir, name)), name);
for (const name of scripts) {
  const source = read(name);
  new vm.Script(source, { filename: name });
  assert(!/\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|eval|importScripts)\s*\(/.test(source), 'network or eval in ' + name);
}
for (const name of content.css) assert(!/@import|url\(["']?https?:/.test(read(name)), 'remote resource in ' + name);

// Settings survive bad values, and every one has a control in the popup.
const context = vm.createContext({});
vm.runInContext(read('settings.js'), context);
const { K24 } = context;
const plain = value => ({ ...value });
assert.deepEqual(plain(K24.normalize()), plain(K24.defaults));
assert.deepEqual(plain(K24.normalize({ style: 'toString', accent: 'teal' })), plain(K24.defaults));
assert.equal(K24.normalize({ style: 'hud', accent: 'red', titles: false }).titles, false);
const popup = read('popup.html');
for (const id of Object.keys(K24.defaults)) assert(popup.includes(`id="${id}"`), 'no popup control for ' + id);

// Optional looks never leak into the others, and no selector restyles the whole page on hover.
const selectors = css => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/@keyframes[^{]+\{(?:[^{}]*\{[^}]*\})*\s*\}/g, '')
  .match(/[^{}]+(?=\{)/g).map(text => text.trim()).filter(text => !text.startsWith('@')).flatMap(text => text.split(/,\s*\n/));
for (const selector of selectors(read('hud.css'))) assert(/data-k24-style="hud"|data-k24-(backdrop|trail)/.test(selector), 'ungated HUD rule: ' + selector);
for (const selector of selectors(read('titles.css'))) assert(selector.trim().startsWith('html[data-k24-titles]'), 'ungated title rule: ' + selector);
for (const name of content.css) assert(!read(name).includes(':has('), ':has() in ' + name);
for (const accent of ['cyan', 'red', 'green', 'purple', 'amber']) {
  assert(read('hud.css').includes(`hud/${accent}.webp`), accent);
  assert(fs.existsSync(path.join(dir, 'hud', accent + '.webp')), accent);
  assert(popup.includes(`value="${accent}"`), accent);
}

// Documentation points at files that exist and at this version.
const readme = read('README.md');
for (const [, file] of readme.matchAll(/(?:\]\(|src=")((?!https?:|#)[^)"]+)/g)) assert(fs.existsSync(path.join(dir, file)), 'README links to missing ' + file);
assert(readme.includes(`Keep-system24-${manifest.version}.zip`), 'README names another version');
assert(read('CHANGELOG.md').includes(`## ${manifest.version}\n`), 'CHANGELOG has no entry for this version');
console.log(`Keep // system24 ${manifest.version}: all checks passed`);
