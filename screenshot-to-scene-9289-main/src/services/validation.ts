export function validatePasswords(password: string, confirmation: string): string {
 if (password.length < 6) return 'Use a password with at least 6 characters.';
 if (password !== confirmation) return 'Your passwords don’t match. Please try again.';
 return '';
}
export function validateCover(file: Pick<File, 'type' | 'size'>): string {
 if (!file.type.startsWith('image/')) return 'Please choose an image file.';
 if (file.size > 5 * 1024 * 1024) return 'Please choose an image smaller than 5 MB.';
 return '';
}
export function validateStory(title: string, content: string): string {
 if (!title.trim()) return 'Give your story a title before publishing.';
 if (!content.replace(/<[^>]*>/g, '').trim()) return 'Write a little of your story before publishing.';
 return '';
}
