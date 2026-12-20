import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import plugin from '../index.js';

test('registers one v1 Decision provider synchronously matching the manifest', () => {
  const manifest = JSON.parse(readFileSync(new URL('../openclaw.plugin.json', import.meta.url), 'utf8'));
  const providers = [];
  const result = plugin.register({ registerDecisionProvider(p) { providers.push(p); } });
  assert.equal(result, undefined);
  assert.equal(plugin.id, manifest.id);
  assert.equal(providers.length, 1);
  const [provider] = providers;
  assert.deepEqual(manifest.contracts.decisionProviders, [provider.id]);
  assert.equal(provider.contractVersion, 1);
  assert.equal(typeof provider.evaluate, 'function');
  for (const model of manifest.decisionModels) assert.equal(model.provider, provider.id);
});

test('declares the minimum plugin API as a range, not an exact host version', () => {
  const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(pkg.openclaw.compat.pluginApi, '>=2026.9.8');
});
