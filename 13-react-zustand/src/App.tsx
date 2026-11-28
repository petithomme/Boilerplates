import { useCounterStore } from './store';

export function App() {
  const count = useCounterStore((state) => state.count);
  const doubleCount = useCounterStore((state) => state.count * 2);
  const increment = useCounterStore((state) => state.increment);
  const decrement = useCounterStore((state) => state.decrement);
  const reset = useCounterStore((state) => state.reset);

  return (
    <main>
      <h1>React + Zustand</h1>
      <p>A small counter with shared state. Make it your own.</p>
      <section className="counter" aria-label="Counter example">
        <output className="count" aria-label="Count" aria-live="polite">{count}</output>
        <div className="controls">
          <button type="button" onClick={decrement}>Decrease</button>
          <button type="button" onClick={increment}>Increase</button>
          <button type="button" onClick={reset}>Reset</button>
        </div>
        <p>Double: <output aria-label="Double count">{doubleCount}</output></p>
      </section>
      <p className="hint">State resets when you reload the page.</p>
    </main>
  );
}
