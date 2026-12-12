# User Directory

A small web app that lists users from the
[JSONPlaceholder](https://jsonplaceholder.typicode.com/) API. You can:

- search users by name (capital letters and extra spaces are ignored)
- sort users by name or city (A-Z)
- click a user's name to show or hide their posts

Users and posts are cached in `localStorage`, so they load instantly the
second time.

**Live site:** https://psychomath.github.io/user-directory/

## How to run it

```bash
npm install
npm start
```

Then open the address that `serve` prints (in Codespaces, open the forwarded
port).

## Scripts

| Script           | What it does                                      |
| ---------------- | ------------------------------------------------- |
| `npm start`      | Serves the app locally with `serve`               |
| `npm test`       | Runs the unit tests in `test/` with `node --test` |
| `npm run lint`   | Checks the code with ESLint                       |
| `npm run format` | Formats every file with Prettier                  |

GitHub Actions runs `npm run lint` and `npm test` on every push and pull
request.

## Project structure

```
index.html          page, search box and sort list
js/main.js          wires everything together
js/filter.js        filterUsers and sortUsers (no DOM, so they can be tested)
js/users.js         fetches and caches users
js/posts.js         fetches and caches posts
js/ui.js            renders users and posts
test/filter.test.js tests for filter.js
```

## Reflection

_Which SDLC phase was the hardest for you, and why?_

The hardest phase for me was **testing**. Writing the tests themselves was
short, but getting my code into a shape that could be tested took the most
thought. My filter logic first lived next to the DOM code in `main.js`, and
the tests run in Node, where there is no `document` or `localStorage`. I had
to move the logic into `filter.js` as pure functions that take an array and
return a new one, and only then could I import them in a test.

Choosing what to test was also harder than I expected. The normal case
(searching for "ervin") was obvious, but the empty search, the empty list and
the wrong input (`null`) are the cases that would actually break the app, and
I would not have thought about them without writing acceptance criteria
first. I also learned that `assert.equal` fails on two arrays with the same
content, so I had to use `assert.deepEqual`. Now that the tests run in GitHub
Actions on every push, I trust my changes much more, for example when I
added sorting in a pull request.
