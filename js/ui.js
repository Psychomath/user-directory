const userListEl = document.getElementById('user-list');
const statusEl = document.getElementById('status');

export function setStatus(message) {
  statusEl.textContent = message;
}

export function renderUsers(users, onUserClick) {
  userListEl.innerHTML = '';

  users.forEach((user) => {
    const li = document.createElement('li');
    li.className = 'user-item';

    const header = document.createElement('div');

    const nameSpan = document.createElement('span');
    nameSpan.className = 'user-name';
    nameSpan.textContent = user.name;

    const citySpan = document.createElement('span');
    citySpan.className = 'user-city';
    citySpan.textContent = `(${user.address.city})`;

    const postsContainer = document.createElement('div');

    nameSpan.addEventListener('click', () => {
      onUserClick(user.id, postsContainer);
    });

    header.append(nameSpan, citySpan);
    li.append(header, postsContainer);
    userListEl.appendChild(li);
  });
}

export function renderUserPosts(container, posts) {
  container.innerHTML = '';

  if (posts.length === 0) {
    container.textContent = 'No posts found.';
    return;
  }

  const ul = document.createElement('ul');
  ul.className = 'posts-list';

  posts.forEach((post) => {
    const li = document.createElement('li');
    li.textContent = post.title;
    ul.appendChild(li);
  });

  container.appendChild(ul);
}
