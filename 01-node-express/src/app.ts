import express from "express";
import { hello } from "./handlers.js";

export const app = express();
app.use(express.json());
app.disable("x-powered-by");
app.get("/", hello);
app.get("/health", (_req, res) => res.json({ status: "ok" }));
