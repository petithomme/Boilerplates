import '@angular/compiler';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { counterFeature, increment } from '../src/app/counter.store.ts';

test('increment returns a new counter state without changing the old state', () => {
  const previous = { count: 0 };
  const next = counterFeature.reducer(previous, increment());

  assert.deepEqual(next, { count: 1 });
  assert.deepEqual(previous, { count: 0 });
  assert.notEqual(next, previous);
});
