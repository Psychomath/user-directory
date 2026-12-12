import { test } from "node:test";
import assert from "node:assert/strict";
import { filterUsers } from "../js/filter.js";

const users = [
  { id: 1, name: "Leanne Graham" },
  { id: 2, name: "Ervin Howell" },
  { id: 3, name: "Clementine Bauch" },
];

test("ignores capital letters in the search text", () => {
  const result = filterUsers(users, { query: "ERVIN" });
  assert.deepEqual(result, [{ id: 2, name: "Ervin Howell" }]);
});

test("returns every user when the search is empty", () => {
  const result = filterUsers(users, { query: "   " });
  assert.deepEqual(result, users);
  assert.notEqual(result, users, "should return a new array");
});

test("returns an empty array for an empty list", () => {
  assert.deepEqual(filterUsers([], { query: "ervin" }), []);
});

test("throws a TypeError when users is not an array", () => {
  assert.throws(() => filterUsers(null, { query: "ervin" }), TypeError);
});
