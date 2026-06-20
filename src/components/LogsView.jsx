import React from 'react';
import { NotebookPen, Sparkles } from 'lucide-react';
import { categoryTone } from '../data/mockData';
import MilestoneCard from './MilestoneCard';

const LogsView = ({ milestones, onDelete, onEdit }) => {
  const logs = milestones.filter((m) => m.type === 'log');

  if (logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[2rem] border border-zinc-800/80 bg-zinc-900/30 py-20 text-center">
        <NotebookPen className="mb-4 h-10 w-10 text-amber-300/60" />
        <p className="text-base font-semibold text-white">No dev logs yet</p>
        <p className="mt-2 text-sm text-zinc-500">Start documenting your learning, decisions, and progress.</p>
      </div>
    );
  }

  // Group logs by month/year
  const grouped = logs.reduce((acc, log) => {
    const key = log.date ? formatMonthYear(log.date) : 'Undated';
    if (!acc[key]) acc[key] = [];
    acc[key].push(log);
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      {/* Summary */}
      <div className="rounded-[2rem] border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-md flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10 ring-1 ring-amber-500/20">
          <NotebookPen className="h-5 w-5 text-amber-300" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Total Entries</p>
          <p className="mt-1 text-3xl font-semibold text-white">{logs.length}</p>
        </div>
      </div>

      {/* Timeline grouped by month */}
      {Object.entries(grouped).map(([month, entries]) => (
        <section key={month}>
          <div className="mb-4 flex items-center gap-3">
            <Sparkles className="h-4 w-4 text-amber-300" />
            <span className="text-sm font-medium text-amber-300 uppercase tracking-[0.2em]">{month}</span>
            <div className="flex-1 h-px bg-zinc-800/80" />
            <span className="text-xs text-zinc-500">{entries.length} {entries.length === 1 ? 'entry' : 'entries'}</span>
          </div>

          <div className="relative pl-5 space-y-4">
            {/* Timeline line */}
            <div className="absolute left-0 top-2 bottom-2 w-px bg-zinc-800/80" />

            {entries.map((log) => (
              <div key={log.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute -left-5 top-6 h-2.5 w-2.5 rounded-full border border-zinc-700 bg-amber-400 ring-4 ring-zinc-950" />
                <MilestoneCard milestone={log} onDelete={onDelete} onEdit={onEdit} />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

const formatMonthYear = (dateStr) => {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  } catch {
    return 'Undated';
  }
};

export default LogsView;
