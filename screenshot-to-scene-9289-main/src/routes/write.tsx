import { createFileRoute } from '@tanstack/react-router';
import { BlogEditor } from '@/components/blog/editor';
import { useEffect, useState } from 'react';
import { authService } from '@/services/api';
export const Route = createFileRoute('/write')({ head: () => ({ meta: [{ title: 'Write your story — BilliBlogger' }, { name: 'description', content: 'A distraction-free space for your next idea.' }, { property: 'og:title', content: 'Write your story — BilliBlogger' }, { property: 'og:description', content: 'Find your voice. Share your perspective.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Write });
function Write() { const navigate=Route.useNavigate(); const [ready,setReady]=useState(false); useEffect(()=>{authService.me().then(({user})=>{if(!user) void navigate({to:'/sign-in'}); else setReady(true);}).catch(()=>void navigate({to:'/sign-in'}));},[navigate]); return ready?<BlogEditor/>:<main className="container page-space"><p>Checking your account…</p></main>; }
