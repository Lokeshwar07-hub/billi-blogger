export interface User { id: string; name: string; email?: string; username: string; bio: string; avatar?: string }
export interface Blog { id: string; title: string; description: string; cover: string; author: User; category: string; tags: string[]; publishedAt: string; readingMinutes: number; content: string; status: 'published' | 'draft' }
export interface Comment { id: string; blogId: string; author: User; content: string; createdAt: string }
export interface Credentials { email: string; password: string }
export interface Registration extends Credentials { name: string; confirmPassword: string }
export interface AuthSession { user: User }
export interface BlogInput { title: string; description: string; content: string; category: string; tags: string[]; coverFile?: File }
