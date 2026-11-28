import assert from 'node:assert/strict';
import { test } from 'node:test';
import { counterReducer } from '../counter.ts';

test('counter actions update and reset the count', () => {
  const increased = counterReducer(0, 'increment');
  assert.equal(increased, 1);
  assert.equal(counterReducer(increased, 'decrement'), 0);
  assert.equal(counterReducer(increased, 'reset'), 0);
});
