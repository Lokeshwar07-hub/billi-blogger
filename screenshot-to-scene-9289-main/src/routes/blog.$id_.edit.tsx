import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { BlogEditor } from '@/components/blog/editor';
import { authService, blogService } from '@/services/api';
import type { Blog } from '@/types/blog';
export const Route = createFileRoute('/blog/$id_/edit')({ head: () => ({ meta: [{ title: 'Edit story — BilliBlogger' }, { name: 'description', content: 'Refine your BilliBlogger story.' }] }), component: Edit });
function Edit() { const {id}=Route.useParams(); const navigate=Route.useNavigate(); const [blog,setBlog]=useState<Blog|null>(null); const [error,setError]=useState(''); const [ready,setReady]=useState(false); useEffect(()=>{authService.me().then(({user})=>{if(!user){void navigate({to:'/sign-in'});return;} setReady(true); return blogService.get(id).then(result=>{if(!result.canEdit) throw new Error('You can only edit your own stories.'); setBlog(result);});}).catch(e=>setError(e.message));},[id,navigate]); if(error)return <main className="container page-space"><h1>This story can’t be edited.</h1><p>{error}</p><Link className="button" to="/dashboard">Back to dashboard</Link></main>; return ready&&blog?<BlogEditor blog={blog}/>:<main className="container page-space"><p>Loading story…</p></main>; }
