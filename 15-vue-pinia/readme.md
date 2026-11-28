# Vue + Pinia

Requires Node.js 24+ and npm. Uses Vue 3, Pinia 4, Vite 8, and TypeScript.

Run these commands from this folder:

```sh
npm ci
npm run dev
```

Open http://localhost:5173/. The counter demonstrates increment, decrement,
reset, and a derived value. State is in memory and resets on page reload.

`src/stores/counter.ts` defines the Pinia state, getter, and actions.
`src/main.ts` registers Pinia. `src/App.vue` uses `storeToRefs` to keep the
count and derived double count reactive.

Build and preview:

```sh
npm run build
npm run preview
```

The build type-checks the app and writes static files to `dist/`.
The preview command serves the compiled `dist/` folder on port 4173.
Deploy the contents of the output folder to a static web host.
Change the development port with `npm run dev -- --port 5174`. Stop with Ctrl+C.

`package-lock.json` pins dependencies. Each starter works on its own; no backend
or database is needed. Edit `src/styles.css` for styling.

[Vue](https://vuejs.org/) · [Pinia](https://pinia.vuejs.org/).

## Tests

After `npm ci`, Node’s built-in test runner checks the Pinia store’s increment action and derived double value. No browser is needed.

```sh
npm test
```
