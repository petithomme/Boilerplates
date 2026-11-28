import assert from "node:assert/strict";
import { mock, test } from "node:test";
import type { Request, Response } from "express";
import { hello } from "../src/handlers.js";

test("hello sends the greeting as JSON", () => {
  const json = mock.fn();
  hello({} as Request, { json } as unknown as Response, () => {});

  assert.equal(json.mock.callCount(), 1);
  assert.deepEqual(json.mock.calls[0].arguments, [{ message: "Hello, world!" }]);
});
