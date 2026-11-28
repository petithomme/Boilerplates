# Angular + NgRx

Requires Node.js 24.15+ (24.x) or 26+, and npm. Uses Angular 22, NgRx Store 22,
and TypeScript 6.

Run these commands from this folder:

```sh
npm ci
npm run dev
```

Open http://localhost:4200/. The counter demonstrates increment, decrement,
reset, and a derived value. State is in memory and resets on page reload.

`src/app/counter.store.ts` defines actions, the reducer, and selectors.
`src/main.ts` registers the store. `src/app/app.component.ts` reads it with
`selectSignal` and dispatches actions from the template. Uses standalone
components and Angular's default zoneless change detection.

Build and preview:

```sh
npm run build
npm run preview
```

The build type-checks the app and writes static files to `dist/angular-ngrx/browser/`.
The preview command rebuilds in production mode and serves on port 4200.
Deploy the contents of the output folder to a static web host.
Change the development port with `npm run dev -- --port 4201`. Stop with Ctrl+C.

`package-lock.json` pins dependencies. Each starter works on its own; no backend
or database is needed. Edit `src/styles.css` for styling.

[Angular](https://angular.dev/) · [NgRx Store](https://ngrx.io/guide/store).

## Tests

After `npm ci`, Node’s built-in test runner checks the NgRx reducer’s increment action and verifies that it preserves the previous state. No browser is needed.

```sh
npm test
```
