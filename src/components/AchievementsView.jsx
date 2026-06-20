import React from 'react';
import { Award, CalendarClock, ShieldCheck } from 'lucide-react';
import { categoryTone, createExpiryLabel } from '../data/mockData';
import MilestoneCard from './MilestoneCard';

const AchievementsView = ({ milestones, onDelete, onEdit }) => {
  const certs = milestones.filter((m) => m.type === 'certificate');
  const expiring = certs.filter((m) => createExpiryLabel(m.expiryDate) !== null);
  const healthy = certs.filter((m) => createExpiryLabel(m.expiryDate) === null);

  if (certs.length === 0) {
    return (
      <EmptyState
        icon={<Award className="h-10 w-10 text-emerald-300/60" />}
        title="No certificates yet"
        message="Add your first certificate to start tracking your achievements."
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Summary row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Total Certificates" value={certs.length} tone="emerald" />
        <StatTile label="Expiring Soon" value={expiring.length} tone="amber" />
        <StatTile label="Healthy" value={healthy.length} tone="indigo" />
      </div>

      {/* Expiring section */}
      {expiring.length > 0 && (
        <section>
          <SectionHeader icon={<CalendarClock className="h-4 w-4 text-amber-300" />} title="Expiring Soon" color="text-amber-300" />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {expiring.map((m) => (
              <MilestoneCard key={m.id} milestone={m} onDelete={onDelete} onEdit={onEdit} />
            ))}
          </div>
        </section>
      )}

      {/* Healthy section */}
      {healthy.length > 0 && (
        <section>
          <SectionHeader icon={<ShieldCheck className="h-4 w-4 text-emerald-300" />} title="All Certificates" color="text-emerald-300" />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {healthy.map((m) => (
              <MilestoneCard key={m.id} milestone={m} onDelete={onDelete} onEdit={onEdit} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

const StatTile = ({ label, value, tone }) => {
  const toneMap = {
    emerald: 'text-emerald-300',
    amber: 'text-amber-300',
    indigo: 'text-indigo-300',
  };
  return (
    <div className="rounded-[2rem] border border-zinc-800/80 bg-zinc-900/50 p-5 backdrop-blur-md">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{label}</p>
      <p className={`mt-2 text-4xl font-semibold ${toneMap[tone]}`}>{value}</p>
    </div>
  );
};

const SectionHeader = ({ icon, title, color }) => (
  <div className={`flex items-center gap-2 text-sm font-medium ${color}`}>
    {icon}
    <span>{title}</span>
  </div>
);

const EmptyState = ({ icon, title, message }) => (
  <div className="flex flex-col items-center justify-center rounded-[2rem] border border-zinc-800/80 bg-zinc-900/30 py-20 text-center">
    <div className="mb-4">{icon}</div>
    <p className="text-base font-semibold text-white">{title}</p>
    <p className="mt-2 text-sm text-zinc-500">{message}</p>
  </div>
);

export default AchievementsView;
