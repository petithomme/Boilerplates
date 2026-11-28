export type CounterAction = 'increment' | 'decrement' | 'reset';

export function counterReducer(count: number, action: CounterAction): number {
  switch (action) {
    case 'increment': return count + 1;
    case 'decrement': return count - 1;
    case 'reset': return 0;
  }
}
