/*
 * Reflection: Why should ui.js not call fetch or localStorage directly?
 *
 * ui.js should only handle rendering HTML and updating the DOM. Keeping fetch
 * and localStorage inside users.js and posts.js separates data logic from the
 * interface, so if we change the API URL or how we cache data later, we don't
 * have to touch any UI code. It also makes the UI functions easier to test with
 * dummy data.
 */

import { getUsers } from "./users.js";
import { getPosts } from "./posts.js";
import { renderUsers, renderUserPosts, setStatus } from "./ui.js";
import { filterUsers, sortUsers } from "./filter.js";

const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
let currentUsers = [];

async function handleUserClick(userId, postsContainer) {
  if (postsContainer.innerHTML !== "") {
    postsContainer.innerHTML = "";
    return;
  }

  postsContainer.textContent = "Loading posts...";

  try {
    const posts = await getPosts(userId);
    renderUserPosts(postsContainer, posts);
  } catch (error) {
    postsContainer.textContent = `Error: ${error.message}`;
  }
}

function updateUserList() {
  const filtered = filterUsers(currentUsers, { query: searchInput.value });

  if (filtered.length === 0 && currentUsers.length > 0) {
    setStatus("No users match your search.");
  } else {
    setStatus("");
  }

  const sorted = sortUsers(filtered, sortSelect.value);
  renderUsers(sorted, handleUserClick);
}

searchInput.addEventListener("input", updateUserList);
sortSelect.addEventListener("change", updateUserList);

async function init() {
  setStatus("Loading users...");
  try {
    currentUsers = await getUsers();
    setStatus("");
    updateUserList();
  } catch (error) {
    setStatus(`Error: ${error.message}`);
  }
}

init();
