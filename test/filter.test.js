import { test } from "node:test";
import assert from "node:assert/strict";
import { filterUsers, sortUsers } from "../js/filter.js";

const leanne = {
  id: 1,
  name: "Leanne Graham",
  address: { city: "Gwenborough" },
};
const ervin = { id: 2, name: "Ervin Howell", address: { city: "Wisokyburgh" } };
const clementine = {
  id: 3,
  name: "Clementine Bauch",
  address: { city: "McKenziehaven" },
};
const users = [leanne, ervin, clementine];

test("ignores capital letters in the search text", () => {
  const result = filterUsers(users, { query: "ERVIN" });
  assert.deepEqual(result, [ervin]);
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

test("sorts users by name (A-Z)", () => {
  assert.deepEqual(sortUsers(users, "name"), [clementine, ervin, leanne]);
});

test("sorts users by city (A-Z) without changing the original list", () => {
  assert.deepEqual(sortUsers(users, "city"), [leanne, clementine, ervin]);
  assert.deepEqual(users, [leanne, ervin, clementine]);
});
