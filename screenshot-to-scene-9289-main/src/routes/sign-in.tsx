import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/components/auth';
export const Route = createFileRoute('/sign-in')({ head: () => ({ meta: [{ title: 'Sign in — BilliBlogger' }, { name: 'description', content: 'Sign in to your BilliBlogger account.' }, { property: 'og:title', content: 'Sign in — BilliBlogger' }, { property: 'og:description', content: 'Your story starts here.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <AuthPage mode="sign-in"/>; }
