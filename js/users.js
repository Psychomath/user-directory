const USERS_CACHE_KEY = 'user_directory_users';
const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export async function getUsers() {
  const cached = localStorage.getItem(USERS_CACHE_KEY);
  if (cached) {
    return JSON.parse(cached);
  }

  const response = await fetch(USERS_URL);
  if (!response.ok) {
    throw new Error(`Failed to fetch users: HTTP ${response.status}`);
  }

  const users = await response.json();
  localStorage.setItem(USERS_CACHE_KEY, JSON.stringify(users));
  return users;
}
