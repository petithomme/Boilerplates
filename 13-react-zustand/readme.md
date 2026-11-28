# React + Zustand

Requires Node.js 24+ and npm. Uses React 19, Zustand 5, Vite 8, and TypeScript.

Run these commands from this folder:

```sh
npm ci
npm run dev
```

Open http://localhost:5173/. The counter demonstrates increment, decrement,
reset, and a derived value. State is in memory and resets on page reload.

`src/store.ts` holds the Zustand state and actions. `src/App.tsx` subscribes to
store values with selectors, including the derived double count.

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

[React](https://react.dev/) · [Zustand](https://zustand.docs.pmnd.rs/).

## Tests

After `npm ci`, Node’s built-in test runner checks the real Zustand store’s increment action. No browser is needed.

```sh
npm test
```
