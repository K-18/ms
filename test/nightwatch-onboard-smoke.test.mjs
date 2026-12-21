import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';

test('nightwatch onboarded ms smoke: package manifest is valid', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  assert.equal(pkg.name, 'ms');
});
