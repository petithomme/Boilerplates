# Express + TypeScript

Requires Node.js 22+ and npm (Node.js 24 recommended).

Run these commands from this folder:

```sh
npm ci
npm run dev
```

Open http://localhost:3000/ for `{"message":"Hello, world!"}` or
http://localhost:3000/health for `{"status":"ok"}`.

`src/app.ts` defines the routes. `src/index.ts` starts the server.
Development mode reloads when you edit TypeScript files.

Build and run the compiled JavaScript:

```sh
npm run build
npm start
```

`npm ci` installs the exact versions in `package-lock.json`. Set `PORT` to change
port 3000, for example `PORT=3001 npm run dev`. Stop with Ctrl+C.

[Framework documentation](https://expressjs.com/).

## Tests

The single test calls `src/handlers.ts` directly and checks its JSON response.

```sh
npm test
```
