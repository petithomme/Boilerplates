import { bootstrapApplication } from '@angular/platform-browser';
import { provideStore } from '@ngrx/store';
import { AppComponent } from './app/app.component';
import { counterFeature } from './app/counter.store';

bootstrapApplication(AppComponent, {
  providers: [provideStore({ counter: counterFeature.reducer })],
}).catch((error: unknown) => console.error(error));
