import { Link } from '@tanstack/react-router';
import { BookOpen, PenLine } from 'lucide-react';
export function DashboardNav() { return <nav className="dashboard-nav" aria-label="Writing space navigation"><h3>YOUR WRITING SPACE</h3><Link to="/dashboard" activeProps={{ className: 'active' }}><BookOpen size={17}/> My stories</Link><Link to="/write"><PenLine size={17}/> Write a story</Link></nav>; }
