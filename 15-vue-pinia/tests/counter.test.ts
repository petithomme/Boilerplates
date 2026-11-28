import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createPinia } from 'pinia';
import { useCounterStore } from '../src/stores/counter.ts';

test('increment updates the counter and its derived double value', () => {
  const counter = useCounterStore(createPinia());
  counter.increment();

  assert.equal(counter.count, 1);
  assert.equal(counter.doubleCount, 2);
});
