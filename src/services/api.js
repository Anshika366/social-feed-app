
export async function fetchUserProfile() {
  const res = await fetch('https://dummyjson.com/users/1');
  if (!res.ok) throw new Error('Failed to load user profile');
  return res.json();
}


export async function fetchPosts({ pageParam = 0 }) {
  const limit = 5;
  const res = await fetch(`https://dummyjson.com/posts?limit=${limit}&skip=${pageParam}`);
  if (!res.ok) throw new Error('Failed to fetch posts');
  return res.json();
}


export async function likePostApi(postId) {
  const res = await fetch(`https://dummyjson.com/posts/${postId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ reactions: { likes: Math.floor(Math.random() * 100) } }) 
  });
  if (!res.ok) throw new Error('Failed to like post');
  return res.json();
}


export async function createPostApi(title, body) {
  const res = await fetch('https://dummyjson.com/posts/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, body, userId: 1 })
  });
  if (!res.ok) throw new Error('Failed to create post');
  return res.json();
}