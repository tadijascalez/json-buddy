import test from "node:test";
import assert from "node:assert/strict";
import { validateJSON, formatJSON, minifyJSON } from "../src/json-buddy.js";

test("validates valid JSON", () => {
  assert.equal(validateJSON('{"ok":true}').valid, true);
});
test("returns an error for invalid JSON", () => {
  assert.equal(validateJSON("{bad}").valid, false);
});
test("formats JSON", () => {
  assert.equal(formatJSON('{"a":1}', 2), '{\n  "a": 1\n}');
});
test("minifies JSON", () => {
  assert.equal(minifyJSON('{ "a": 1 }'), '{"a":1}');
});
test("formatting rejects invalid JSON", () => {
  assert.throws(() => formatJSON("{oops}"));
});
