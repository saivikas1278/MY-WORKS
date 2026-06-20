import React from 'react';
import {
  Award,
  FolderGit2,
  LayoutGrid,
  NotebookPen,
  Plus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { navItems } from '../data/mockData';

const iconMap = {
  LayoutGrid,
  Award,
  FolderGit2,
  NotebookPen,
};

const Layout = ({ children, activeView = 'dashboard', onNavigate = () => {} }) => {
  const renderNavItem = (item, variant = 'desktop') => {
    const Icon = iconMap[item.icon] ?? LayoutGrid;
    const isActive = activeView === item.id;

    return (
      <button
        key={`${variant}-${item.id}`}
        type="button"
        onClick={() => onNavigate(item.id)}
        className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 active:scale-[0.98] ${
          isActive
            ? 'bg-white/8 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)]'
            : 'text-zinc-400 hover:bg-white/5 hover:text-white'
        } ${variant === 'mobile' ? 'flex-1 justify-center px-2 py-2.5 flex-col gap-1' : 'w-full justify-start'}`}
      >
        <Icon
          className={`h-4 w-4 transition-transform duration-300 ${
            isActive ? 'scale-110 text-emerald-300' : 'group-hover:scale-110'
          }`}
        />
        <span className={variant === 'mobile' ? 'text-[10px]' : ''}>{item.label}</span>
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Ambient background gradients */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.08),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(79,70,229,0.10),_transparent_28%),radial-gradient(circle_at_bottom,_rgba(245,158,11,0.06),_transparent_30%)]" />

      {/* Desktop sidebar */}
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-zinc-800/80 bg-zinc-950/70 p-6 backdrop-blur-xl lg:flex lg:flex-col">
        {/* Logo */}
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
            <Sparkles className="h-5 w-5 text-emerald-300" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Digital Vault</p>
            <h1 className="text-lg font-semibold text-white">Achievement Log</h1>
          </div>
        </div>

        {/* Nav */}
        <nav className="space-y-1">
          {navItems.map((item) => renderNavItem(item, 'desktop'))}
        </nav>

        {/* Add milestone button */}
        <button
          type="button"
          onClick={() => onNavigate('upload')}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400/10 border border-emerald-500/20 px-4 py-3 text-sm font-medium text-emerald-300 transition hover:bg-emerald-400/20 hover:border-emerald-500/40 active:scale-[0.98]"
        >
          <Plus className="h-4 w-4" />
          Add milestone
        </button>

        {/* Vault status */}
        <div className="mt-auto rounded-3xl border border-zinc-800/70 bg-white/[0.03] p-4 shadow-2xl shadow-black/20">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 ring-1 ring-emerald-500/20">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Vault Status</p>
              <p className="text-xs text-zinc-400">Synced · Auto-saved locally</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="relative min-h-screen pb-24 lg:pl-72">
        <div className="mx-auto w-full max-w-[1800px] px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          {children}
        </div>
      </main>

      {/* Mobile FAB */}
      <button
        type="button"
        onClick={() => onNavigate('upload')}
        className="fixed bottom-20 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400 text-zinc-950 shadow-[0_18px_40px_rgba(16,185,129,0.28)] transition-transform duration-300 hover:scale-105 active:scale-95 lg:hidden"
        aria-label="Open upload modal"
      >
        <Plus className="h-6 w-6" />
      </button>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-800/80 bg-zinc-950/75 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-1 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-xl gap-1 rounded-3xl border border-white/5 bg-white/[0.03] p-1 shadow-2xl shadow-black/20">
          {navItems.map((item) => renderNavItem(item, 'mobile'))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
