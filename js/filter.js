/**
 * Returns a new array with the users whose name contains the search text.
 * Capital letters and spaces around the search text are ignored.
 *
 * @param {Array} users - the users to filter
 * @param {{ query?: string }} options - the search text
 * @returns {Array} a new array of matching users
 */
export function filterUsers(users, options = {}) {
  if (!Array.isArray(users)) {
    throw new TypeError("users must be an array");
  }

  const query = String(options.query ?? "")
    .trim()
    .toLowerCase();

  return users.filter((user) => user.name.toLowerCase().includes(query));
}
