import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { ms, parse, format } from '../src/index.ts';

test('nightwatch: parses positive durations across units', () => {
  assert.equal(ms('2s'), 2000);
  assert.equal(ms('1.5h'), 5400000);
  assert.equal(ms('2 days'), 172800000);
  assert.equal(parse('500ms'), 500);
});

test('nightwatch: parses negative durations accurately', () => {
  assert.equal(ms('-3s'), -3000);
  assert.equal(parse('-1h'), -3600000);
});

test('nightwatch: formats short and long human-readable durations', () => {
  assert.equal(ms(60000), '1m');
  assert.equal(ms(60000, { long: true }), '1 minute');
  assert.equal(format(120000, { long: true }), '2 minutes');
  assert.equal(format(-60000), '-1m');
});

test('nightwatch: preserves parse/format round-trip invariants', () => {
  for (const value of [1000, 60000, 3600000, 86400000]) {
    assert.equal(parse(format(value)), value);
  }
});

test('nightwatch: rejects empty, invalid, and >100-char strings safely', () => {
  assert.throws(() => parse(''), Error);
  assert.throws(() => parse('x'.repeat(101)), Error);
  assert.ok(Number.isNaN(parse('not-a-duration')));
});

test('nightwatch: onboarding policy (.nightwatch.json) and AGENTS.md are valid', () => {
  const policy = JSON.parse(fs.readFileSync('.nightwatch.json', 'utf8'));
  assert.equal(policy.schemaVersion, 'nightwatch-policy-v1');
  assert.equal(policy.permissionMode, 'fail-on-ask');
  assert.ok(fs.existsSync('AGENTS.md'));
});
