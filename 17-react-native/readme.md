# React Native

Requires Node.js 24.3+ (24.x) or 26+ and npm. Uses Expo SDK 58, React Native, and TypeScript.
Run these commands from this folder:

```sh
npm ci
npm start
```

Scan the QR code with the matching [Expo Go](https://expo.dev/go) app on Android
or iOS. The computer and phone must be on the same network. A local browser
preview is also available with `npm run web` at http://localhost:8081/.

`App.tsx` is a single counter screen using React’s `useReducer` and native UI
components. `counter.ts` holds the state transitions.
`index.ts` registers it with Expo. `app.json` holds the app name and identifiers.
No routing, backend, account, or database is needed. State resets when the app reloads.

```sh
npm run typecheck
npm run build
```

The build writes a static web app to `dist/`. For example, serve it with
`python3 -m http.server 8080 --directory dist` and open http://localhost:8080/.

For local native builds, install Android Studio and the Android SDK, or Xcode
on macOS for iOS, then run `npx expo run:android` or `npx expo run:ios`.
Expo generates the native folders from `app.json`; they are ignored here.
Change the example application identifiers before distributing your own app.
These native builds are separate from the web export.

`package-lock.json` pins dependencies. Stop the development server with Ctrl+C.
[Expo setup](https://docs.expo.dev/get-started/set-up-your-environment/).

## Tests

After `npm ci`, Node’s built-in test runner checks increment, decrement, and reset in `counter.ts`. This is a state unit test; it needs no emulator or browser.

```sh
npm test
```
