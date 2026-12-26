import type { Blog, BlogInput, Comment, Credentials, Registration, User } from '@/types/blog';

const baseUrl = import.meta.env.VITE_API_BASE_URL ?? (import.meta.env.DEV ? 'http://localhost:8000' : '');
export const INTEGRATION_MESSAGE = 'The API is not configured. Set VITE_API_BASE_URL to the Express backend URL.';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!baseUrl) throw new Error(INTEGRATION_MESSAGE);
  const response = await fetch(`${baseUrl}${path}`, { credentials: 'include', ...init });
  const payload = await response.json().catch(() => ({})) as { error?: string };
  if (!response.ok) throw new Error(payload.error || `Request failed (${response.status}).`);
  return payload as T;
}

const json = (method: string, data?: unknown): RequestInit => ({ method, headers: { 'Content-Type': 'application/json' }, ...(data === undefined ? {} : { body: JSON.stringify(data) }) });

export const authService = {
  me: () => request<{ user: User | null }>('/api/auth/me'),
  signIn: (data: Credentials) => request<{ user: User }>('/api/auth/signin', json('POST', data)),
  register: (data: Registration & { avatar?: File }) => {
    const form = new FormData(); form.set('fullName', data.name); form.set('email', data.email); form.set('password', data.password); form.set('confirmPassword', data.confirmPassword); if (data.avatar) form.set('profileImage', data.avatar);
    return request<{ user: User }>('/api/auth/register', { method: 'POST', body: form });
  },
  logout: () => request<{ success: boolean }>('/api/auth/logout', json('POST')),
};

export const blogService = {
  list: async () => (await request<Blog[]>('/api/blogs')).map(withDescription),
  get: async (id: string) => withDescription(await request<Blog & { comments: Comment[]; canEdit: boolean }>(`/api/blogs/${encodeURIComponent(id)}`)),
  save: (data: BlogInput, id?: string) => {
    const form = new FormData(); form.set('title', data.title); form.set('body', data.content); if (data.coverFile) form.set('coverImage', data.coverFile);
    return request<Blog>(id ? `/api/blogs/${encodeURIComponent(id)}` : '/api/blogs', { method: id ? 'PUT' : 'POST', body: form }).then(withDescription);
  },
  remove: (id: string) => request<{ success: boolean }>(`/api/blogs/${encodeURIComponent(id)}`, { method: 'DELETE' }),
};

function withDescription<T extends Blog>(blog: T): T {
  return { ...blog, description: blog.content.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 180), category: 'Stories', tags: [] };
}

export const commentService = { create: (blogId: string, content: string) => request<Comment>('/api/comments', json('POST', { blogId, content })) };
export const profileService = { get: (id: string) => request<User>(`/api/users/${encodeURIComponent(id)}`) };
