import assert from "node:assert/strict";
import { test } from "node:test";
import { rootValue } from "../src/resolvers.js";

test("hello resolves a supplied name and defaults to world", () => {
  assert.equal(rootValue.hello({ name: "Ada" }), "Hello, Ada!");
  assert.equal(rootValue.hello({}), "Hello, world!");
});
