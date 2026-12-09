import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

test('Vite production build creates an index.html file', () => {
  assert.equal(existsSync('dist/index.html'), true);
});

test('Production index.html contains the React root element', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  assert.match(html, /id="root"/);
});
