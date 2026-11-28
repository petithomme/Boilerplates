import express from "express";

export const app = express();
app.use(express.json());
app.disable("x-powered-by");
app.get("/", (_req, res) => res.json({ message: "Hello, world!" }));
app.get("/health", (_req, res) => res.json({ status: "ok" }));
