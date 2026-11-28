import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { counterFeature, decrement, increment, reset, selectDoubleCount } from './counter.store';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private readonly store = inject(Store);
  readonly count = this.store.selectSignal(counterFeature.selectCount);
  readonly doubleCount = this.store.selectSignal(selectDoubleCount);

  increment(): void { this.store.dispatch(increment()); }
  decrement(): void { this.store.dispatch(decrement()); }
  reset(): void { this.store.dispatch(reset()); }
}
