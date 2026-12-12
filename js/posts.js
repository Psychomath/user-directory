export async function getPosts(userId) {
  const cacheKey = `user_posts_${userId}`;
  const cached = localStorage.getItem(cacheKey);

  if (cached) {
    return JSON.parse(cached);
  }

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
  );
  if (!response.ok) {
    throw new Error(
      `Failed to fetch posts for user ${userId}: HTTP ${response.status}`,
    );
  }

  const posts = await response.json();
  localStorage.setItem(cacheKey, JSON.stringify(posts));
  return posts;
}
