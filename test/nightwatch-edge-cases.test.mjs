import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('repository exposes valid package metadata and AGENTS guardrail spec', () => {
  const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  assert.equal(pkg.name, 'ms');
  assert.ok(fs.existsSync('AGENTS.md'));
});