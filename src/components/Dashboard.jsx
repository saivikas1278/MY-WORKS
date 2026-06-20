import React, { useMemo, useState } from 'react';
import {
  CalendarClock, Filter, Flame, Layers3, Rocket, Search,
  Sparkles, Trophy, X,
} from 'lucide-react';
import { categoryTone, createExpiryLabel, tagCloud } from '../data/mockData';
import MilestoneCard from './MilestoneCard';

const Dashboard = ({ milestones = [], stats, onDelete, onEdit }) => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('all');
  const [selectedTag, setSelectedTag] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return milestones.filter((m) => {
      const matchType = selectedType === 'all' || m.type === selectedType;
      const matchTag = !selectedTag || (m.technologies ?? []).includes(selectedTag);
      const matchSearch =
        !searchQuery ||
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchType && matchTag && matchSearch;
    });
  }, [milestones, selectedType, selectedTag, searchQuery]);

  const hasActiveFilter = selectedType !== 'all' || selectedTag !== '' || searchQuery !== '';

  const clearFilters = () => {
    setSelectedType('all');
    setSelectedTag('');
    setSearchQuery('');
    setFilterOpen(false);
  };

  const certificates = milestones.filter((m) => m.type === 'certificate');

  return (
    <section>
      {/* ── Mobile layout ─────────────────────────────── */}
      <div className="lg:hidden space-y-4">
        <ProfileCard stats={stats} mobile />
        <FeedPanel
          items={filteredItems}
          filterOpen={filterOpen}
          setFilterOpen={setFilterOpen}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedTag={selectedTag}
          setSelectedTag={setSelectedTag}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          hasActiveFilter={hasActiveFilter}
          clearFilters={clearFilters}
          onDelete={onDelete}
          onEdit={onEdit}
          mobile
        />
      </div>

      {/* ── Desktop 3-column layout ─────────────────── */}
      <div className="hidden lg:grid lg:grid-cols-[320px_minmax(0,1fr)_300px] xl:gap-6">
        {/* Left sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:overflow-hidden">
          <ProfileCard stats={stats} />
        </aside>

        {/* Center feed */}
        <div className="space-y-4 lg:h-[calc(100vh-3rem)] lg:overflow-auto lg:pr-1">
          <FeedPanel
            items={filteredItems}
            filterOpen={filterOpen}
            setFilterOpen={setFilterOpen}
            selectedType={selectedType}
            setSelectedType={setSelectedType}
            selectedTag={selectedTag}
            setSelectedTag={setSelectedTag}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            hasActiveFilter={hasActiveFilter}
            clearFilters={clearFilters}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        </div>

        {/* Right sidebar */}
        <aside className="space-y-4">
          {/* Tag cloud */}
          <div className="rounded-[2rem] border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Skill Matrix</p>
                <h3 className="mt-1 text-xl font-semibold text-white">Tag cloud</h3>
              </div>
              <Trophy className="h-5 w-5 text-amber-300" />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {tagCloud.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => setSelectedTag(selectedTag === tag.label ? '' : tag.label)}
                  className={`rounded-full border px-3 py-1.5 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-white/10 ${
                    selectedTag === tag.label
                      ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                      : 'border-zinc-800/80 bg-white/[0.04]'
                  } ${tag.weight === 'lg' ? 'text-base' : tag.weight === 'sm' ? 'text-xs' : ''}`}
                >
                  {tag.label}
                </button>
              ))}
            </div>
            {selectedTag && (
              <button
                type="button"
                onClick={() => setSelectedTag('')}
                className="mt-3 text-xs text-zinc-500 hover:text-zinc-300 transition"
              >
                Clear tag filter ✕
              </button>
            )}
          </div>

          {/* Expiry pulse */}
          <div className="rounded-[2rem] border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-sm text-zinc-300">
              <CalendarClock className="h-4 w-4 text-indigo-300" />
              Expiry pulse
            </div>
            <div className="mt-4 space-y-3">
              {certificates.length === 0 ? (
                <p className="text-xs text-zinc-600">No certificates to track.</p>
              ) : (
                certificates.map((cert) => {
                  const label = createExpiryLabel(cert.expiryDate);
                  return (
                    <div key={cert.id} className="rounded-2xl border border-zinc-800/80 bg-white/[0.03] p-4">
                      <p className="text-sm font-medium text-white">{cert.title}</p>
                      <p className={`mt-1 text-xs ${label ? 'text-amber-300' : 'text-zinc-500'}`}>
                        {label ?? 'Healthy expiry window'}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Momentum note */}
          <div className="rounded-[2rem] border border-zinc-800/80 bg-gradient-to-br from-zinc-900/80 to-zinc-950 p-5 backdrop-blur-md">
            <div className="flex items-center gap-2 text-sm text-zinc-300">
              <Flame className="h-4 w-4 text-amber-300" />
              Momentum note
            </div>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Keep the card stack readable and tactile. Prioritize the feed, make filters feel alive, and let the vault breathe.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};

/* ── Sub-components ─────────────────────────────────────── */

const ProfileCard = ({ stats, mobile = false }) => (
  <div className={`rounded-[2rem] border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-md shadow-glow ${!mobile ? 'transition-transform duration-300 hover:-translate-y-0.5' : ''}`}>
    <div className="flex items-center gap-4">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/5 ring-1 ring-white/10">
        <Rocket className="h-7 w-7 text-emerald-300" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Profile</p>
        <h3 className="mt-1 text-2xl font-semibold text-white">Aman Devlog</h3>
        <p className="text-sm text-zinc-400">Building with React, motion, and polished systems.</p>
      </div>
    </div>

    <div className={`mt-5 grid gap-3 ${mobile ? 'sm:grid-cols-3' : 'lg:grid-cols-1 xl:grid-cols-3'}`}>
      {stats.map((item) => (
        <div key={item.label} className="rounded-2xl border border-zinc-800/80 bg-white/[0.03] p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{item.label}</p>
          <div className="mt-2 flex items-end justify-between gap-3">
            <span className="text-3xl font-semibold text-white">{item.value}</span>
            <span className={`text-xs ${item.tone === 'emerald' ? 'text-emerald-300' : item.tone === 'indigo' ? 'text-indigo-300' : 'text-amber-300'}`}>
              {item.delta}
            </span>
          </div>
        </div>
      ))}
    </div>

    <div className="mt-5 rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-white/[0.04] to-transparent p-4">
      <div className="flex items-center gap-2 text-sm text-zinc-300">
        <Layers3 className="h-4 w-4 text-emerald-300" />
        Current focus stack
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {['UI systems', 'Motion polish', 'Performance'].map((chip) => (
          <span key={chip} className="rounded-full border border-zinc-800/80 bg-zinc-950/60 px-3 py-1 text-xs text-zinc-300">
            {chip}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const FeedPanel = ({
  items,
  filterOpen, setFilterOpen,
  selectedType, setSelectedType,
  selectedTag, setSelectedTag,
  searchQuery, setSearchQuery,
  hasActiveFilter, clearFilters,
  onDelete, onEdit,
  mobile = false,
}) => (
  <div className="rounded-[2rem] border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-md">
    {/* Header */}
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Central Feed</p>
        <h3 className="mt-1 text-xl font-semibold text-white">Latest milestones</h3>
      </div>
      <div className="flex items-center gap-2">
        {hasActiveFilter && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400 transition hover:bg-red-500/20"
          >
            <X className="h-3 w-3" />
            Clear
          </button>
        )}
        <button
          type="button"
          onClick={() => setFilterOpen((p) => !p)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${filterOpen ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' : 'border-zinc-800/80 bg-white/5 text-zinc-200 hover:bg-white/10'}`}
        >
          <Filter className="h-4 w-4" />
          Filter
        </button>
      </div>
    </div>

    {/* Filter panel */}
    {filterOpen && (
      <div className="mt-4 rounded-2xl border border-zinc-800/80 bg-zinc-950/60 p-4 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search milestones..."
            className="w-full rounded-xl border border-zinc-800/80 bg-white/[0.04] pl-10 pr-4 py-2.5 text-sm text-white outline-none placeholder:text-zinc-500 focus:border-zinc-600"
          />
        </div>

        {/* Type filter */}
        <div className="flex flex-wrap gap-2">
          {['all', 'certificate', 'project', 'log'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedType(t)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition ${
                selectedType === t
                  ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                  : 'border-zinc-800/80 bg-white/[0.04] text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {t === 'all' ? 'All types' : t}
            </button>
          ))}
        </div>
      </div>
    )}

    {/* Feed */}
    <div className="mt-5 space-y-4">
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Sparkles className="mb-3 h-8 w-8 text-zinc-700" />
          <p className="text-sm font-medium text-zinc-500">No milestones match your filters</p>
          <button type="button" onClick={clearFilters} className="mt-3 text-xs text-emerald-400 hover:text-emerald-300 transition">
            Clear filters
          </button>
        </div>
      ) : (
        items.map((milestone) => (
          <MilestoneCard
            key={milestone.id}
            milestone={milestone}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))
      )}
    </div>
  </div>
);

export default Dashboard;
