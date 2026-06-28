import { Post, Comment, User } from './types';

const BASE_URL = 'https://gorest.co.in/public/v2';

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
  return res.json() as Promise<T>;
}

// page parameter added — defaults to 1
export const fetchPosts = (page: number = 1): Promise<Post[]> =>
  get<Post[]>(`/posts?per_page=20&page=${page}`);

export const fetchUser = (userId: number): Promise<User> =>
  get<User>(`/users/${userId}`);

export const fetchComments = (postId: number): Promise<Comment[]> =>
  get<Comment[]>(`/comments?post_id=${postId}`);