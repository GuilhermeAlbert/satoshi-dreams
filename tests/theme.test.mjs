import test from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { themeInitializationScript, themeStorageKey } from '../lib/theme.ts';

function initialize({ saved = null, systemDark = false, storageBlocked = false } = {}) {
  const root = { dataset: {} };
  runInNewContext(themeInitializationScript, {
    document: { documentElement: root },
    localStorage: {
      getItem(key) {
        assert.equal(key, themeStorageKey);
        if (storageBlocked) throw new Error('Storage is unavailable');
        return saved;
      },
    },
    window: { matchMedia: () => ({ matches: systemDark }) },
  });
  return root.dataset;
}

test('the first paint follows the system when no manual theme is saved', () => {
  assert.deepEqual(initialize({ systemDark: true }), { theme: 'dark', themePreference: 'system' });
  assert.deepEqual(initialize(), { theme: 'light', themePreference: 'system' });
});

test('a saved manual theme takes precedence over the system', () => {
  assert.deepEqual(initialize({ saved: 'light', systemDark: true }), { theme: 'light', themePreference: 'light' });
  assert.deepEqual(initialize({ saved: 'dark' }), { theme: 'dark', themePreference: 'dark' });
});

test('invalid or blocked storage falls back to the system before rendering', () => {
  assert.deepEqual(initialize({ saved: 'invalid', systemDark: true }), { theme: 'dark', themePreference: 'system' });
  assert.deepEqual(initialize({ storageBlocked: true, systemDark: true }), { theme: 'dark', themePreference: 'system' });
});
