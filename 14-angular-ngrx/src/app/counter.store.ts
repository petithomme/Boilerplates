import { createAction, createFeature, createReducer, createSelector, on } from '@ngrx/store';

export const increment = createAction('[Counter] Increment');
export const decrement = createAction('[Counter] Decrement');
export const reset = createAction('[Counter] Reset');

export const counterFeature = createFeature({
  name: 'counter',
  reducer: createReducer(
    { count: 0 },
    on(increment, (state) => ({ count: state.count + 1 })),
    on(decrement, (state) => ({ count: state.count - 1 })),
    on(reset, () => ({ count: 0 })),
  ),
});

export const selectDoubleCount = createSelector(counterFeature.selectCount, (count) => count * 2);
