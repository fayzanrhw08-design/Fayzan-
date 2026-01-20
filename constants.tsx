
import React from 'react';
import { Post, Project, Tutorial, Hackathon, Badge } from './types';

export const MOCK_USER = {
  id: 'u1',
  name: 'Alex Coder',
  role: 'Fullstack Developer',
  avatar: 'https://picsum.photos/seed/alex/200',
  reputation: 1250,
  badges: [
    { id: 'b1', name: 'Early Bird', icon: '🐦', description: 'Joined during Beta', dateEarned: '2024-01-15' },
    { id: 'b2', name: 'Bug Hunter', icon: '🐛', description: 'Found 10+ bugs in community projects', dateEarned: '2024-03-20' }
  ]
};

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    author: 'SarahJS',
    title: 'Why is my React useEffect looping infinitely?',
    content: 'I have a dependency array that includes the state I am updating inside the effect...',
    tags: ['react', 'javascript', 'hooks'],
    upvotes: 24,
    comments: 12,
    createdAt: '2h ago',
    hasAISuggestion: true
  },
  {
    id: 'p2',
    author: 'DevDave',
    title: 'Best practices for Tailwind layout in 2024?',
    content: 'Seeking advice on how to structure large Tailwind projects to keep them maintainable.',
    tags: ['css', 'tailwind', 'design'],
    upvotes: 15,
    comments: 8,
    createdAt: '5h ago'
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'pr1',
    title: 'CodeScribe AI',
    description: 'A VS Code extension that generates documentation from comments.',
    author: 'InnoVator',
    thumbnail: 'https://picsum.photos/seed/project1/600/400',
    tags: ['AI', 'TypeScript', 'VSCode'],
    stars: 156
  },
  {
    id: 'pr2',
    title: 'EcoTrack Dashboard',
    description: 'Sustainability tracker for home electricity usage.',
    author: 'GreenDev',
    thumbnail: 'https://picsum.photos/seed/project2/600/400',
    tags: ['Next.js', 'D3.js', 'IOT'],
    stars: 89
  }
];

export const MOCK_TUTORIALS: Tutorial[] = [
  { id: 't1', title: 'Mastering Framer Motion', level: 'Intermediate', duration: '45 mins', category: 'Frontend', thumbnail: 'https://picsum.photos/seed/t1/400/250' },
  { id: 't2', title: 'Rust for Web Devs', level: 'Advanced', duration: '120 mins', category: 'Systems', thumbnail: 'https://picsum.photos/seed/t2/400/250' },
  { id: 't3', title: 'Intro to Gemini API', level: 'Beginner', duration: '30 mins', category: 'AI', thumbnail: 'https://picsum.photos/seed/t3/400/250' }
];

export const MOCK_HACKATHONS: Hackathon[] = [
  { id: 'h1', title: 'AI Winter Hack 2024', date: 'Dec 15 - Dec 20', prize: '$5,000', status: 'Upcoming' },
  { id: 'h2', title: 'Open Source Jam', date: 'Nov 1 - Nov 30', prize: 'Swag & Mentorship', status: 'Live' }
];

export const ICONS = {
  Forum: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>,
  Showcase: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Tutorials: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>,
  Events: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Profile: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
  Search: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  Plus: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>,
  Sparkles: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
};
