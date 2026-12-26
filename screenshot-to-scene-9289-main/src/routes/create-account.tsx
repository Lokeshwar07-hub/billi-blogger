import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/components/auth';
export const Route = createFileRoute('/create-account')({ head: () => ({ meta: [{ title: 'Create account — BilliBlogger' }, { name: 'description', content: 'Create account to your BilliBlogger account.' }, { property: 'og:title', content: 'Create account — BilliBlogger' }, { property: 'og:description', content: 'Your story starts here.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <AuthPage mode="register"/>; }
