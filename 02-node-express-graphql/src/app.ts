import express from "express";
import { buildSchema } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";

export const app = express();
app.disable("x-powered-by");
app.get("/", (_req, res) => res.json({ message: "Hello, world!" }));
app.get("/health", (_req, res) => res.json({ status: "ok" }));

const schema = buildSchema(`
  type Query {
    hello(name: String = "world"): String!
  }
`);

app.all("/graphql", createHandler({
  schema,
  rootValue: {
    hello: ({ name }: { name?: string | null }) => `Hello, ${name ?? "world"}!`,
  },
}));
