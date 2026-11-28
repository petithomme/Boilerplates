# Express + TypeScript + GraphQL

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

Query the GraphQL endpoint:

```sh
curl http://localhost:3000/graphql \
  -H 'Content-Type: application/json' \
  --data '{"query":"{ hello(name: \"Alice\") }"}'
```

Expected result: `{"data":{"hello":"Hello, Alice!"}}`.
The schema is in `src/app.ts` and the resolver is in `src/resolvers.ts`;
`graphql-http` handles the protocol.

[Framework documentation](https://github.com/graphql/graphql-http#with-express).

## Tests

The single test checks the greeting resolver in `src/resolvers.ts` with and without a name.

```sh
npm test
```
