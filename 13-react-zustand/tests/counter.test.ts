import assert from 'node:assert/strict';
import { test } from 'node:test';
import { useCounterStore } from '../src/store.ts';

test('increment updates the shared counter state', () => {
  useCounterStore.getState().reset();
  try {
    useCounterStore.getState().increment();
    assert.equal(useCounterStore.getState().count, 1);
  } finally {
    useCounterStore.getState().reset();
  }
});
