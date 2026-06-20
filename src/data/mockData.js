export const navItems = [
  { id: 'dashboard', label: 'Vault', icon: 'LayoutGrid' },
  { id: 'achievements', label: 'Achievements', icon: 'Award' },
  { id: 'projects', label: 'Projects', icon: 'FolderGit2' },
  { id: 'logs', label: 'Dev-Log', icon: 'NotebookPen' },
];

export const tagCloud = [
  { label: 'React', weight: 'lg' },
  { label: 'Tailwind', weight: 'lg' },
  { label: 'TypeScript', weight: 'md' },
  { label: 'Framer Motion', weight: 'md' },
  { label: 'Node.js', weight: 'sm' },
  { label: 'Design Systems', weight: 'sm' },
  { label: 'Performance', weight: 'md' },
  { label: 'Accessibility', weight: 'sm' },
  { label: 'Testing', weight: 'sm' },
  { label: 'API Design', weight: 'md' },
  { label: 'Bento Grid', weight: 'lg' },
  { label: 'Dev Experience', weight: 'sm' },
];

export const initialMilestones = [
  {
    id: 1,
    type: 'certificate',
    title: 'Advanced React Architecture',
    description: 'Completed a systems-level React course focused on composition, state orchestration, and reusable UI primitives.',
    technologies: ['React', 'Tailwind', 'TypeScript'],
    expiryDate: '2026-09-18',
    media: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    link: 'https://reactjs.org',
    date: '2026-05-21',
  },
  {
    id: 2,
    type: 'project',
    title: 'Bento Analytics Console',
    description: 'A responsive analytics workspace with draggable panels, live KPIs, and contextual filters for product insights.',
    technologies: ['React', 'Framer Motion', 'Zustand'],
    media: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    link: 'https://github.com',
    date: '2026-06-14',
  },
  {
    id: 3,
    type: 'log',
    title: 'Navigation System Polish',
    description: 'Refined the desktop sidebar and mobile tab bar patterns to reduce friction and improve thumb reachability.',
    technologies: ['UX', 'Responsive Design', 'Accessibility'],
    media: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
    link: '',
    date: '2026-06-18',
  },
  {
    id: 4,
    type: 'certificate',
    title: 'Cloud UI Delivery',
    description: 'Delivered a polished deployment-ready interface with reusable patterns and consistent motion language.',
    technologies: ['React', 'UI Systems', 'Performance'],
    expiryDate: '2027-01-12',
    media: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    link: 'https://github.com',
    date: '2026-04-02',
  },
  {
    id: 5,
    type: 'project',
    title: 'Design System Foundation',
    description: 'Built a token-driven design system with semantic color scales, spacing primitives, and a component library with full dark mode support.',
    technologies: ['Design Systems', 'Tailwind', 'Storybook'],
    media: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
    link: 'https://storybook.js.org',
    date: '2026-03-10',
  },
  {
    id: 6,
    type: 'log',
    title: 'Performance Audit — Core Web Vitals',
    description: 'Ran a full Lighthouse audit, identified paint bottlenecks, and reduced LCP from 3.8s to 1.2s through code splitting and image optimization.',
    technologies: ['Performance', 'Vite', 'Lighthouse'],
    media: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    link: '',
    date: '2026-05-30',
  },
];

export const categoryTone = {
  certificate: {
    label: 'Certificate',
    accent: 'emerald',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
    glowClass: 'from-emerald-500/20 via-emerald-400/5 to-transparent',
  },
  project: {
    label: 'Project',
    accent: 'indigo',
    badgeClass: 'bg-indigo-500/15 text-indigo-300 ring-indigo-500/30',
    glowClass: 'from-indigo-500/20 via-indigo-400/5 to-transparent',
  },
  log: {
    label: 'Log',
    accent: 'amber',
    badgeClass: 'bg-amber-500/15 text-amber-300 ring-amber-500/30',
    glowClass: 'from-amber-500/20 via-amber-400/5 to-transparent',
  },
};

export const createExpiryLabel = (expiryDate) => {
  if (!expiryDate) return null;
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  if (Number.isNaN(diffDays)) return null;
  if (diffDays < 0) return 'Expired';
  if (diffDays <= 30) return `Expires in ${diffDays} day${diffDays === 1 ? '' : 's'}`;
  return null;
};
