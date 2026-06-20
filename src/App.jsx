import React, { useEffect, useMemo, useState } from 'react';
import Dashboard from './components/Dashboard';
import Layout from './components/Layout';
import UploadModal from './components/UploadModal';
import AchievementsView from './components/AchievementsView';
import ProjectsView from './components/ProjectsView';
import LogsView from './components/LogsView';
import { initialMilestones } from './data/mockData';

const STORAGE_KEY = 'vault_milestones';

const loadFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : initialMilestones;
  } catch {
    return initialMilestones;
  }
};

const saveToStorage = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // silently fail
  }
};

const App = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [milestones, setMilestones] = useState(loadFromStorage);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);

  // Persist to localStorage whenever milestones change
  useEffect(() => {
    saveToStorage(milestones);
  }, [milestones]);

  // Dynamic stats derived from actual data
  const stats = useMemo(() => [
    {
      label: 'Total Certs',
      value: milestones.filter((m) => m.type === 'certificate').length,
      delta: '+' + milestones.filter((m) => m.type === 'certificate').length + ' total',
      tone: 'emerald',
    },
    {
      label: 'Active Projects',
      value: milestones.filter((m) => m.type === 'project').length,
      delta: milestones.filter((m) => m.type === 'project').length + ' projects',
      tone: 'indigo',
    },
    {
      label: 'WIP Logs',
      value: milestones.filter((m) => m.type === 'log').length,
      delta: milestones.filter((m) => m.type === 'log').length + ' entries',
      tone: 'amber',
    },
  ], [milestones]);

  const handleSave = (item) => {
    setMilestones((prev) => {
      const exists = prev.find((m) => m.id === item.id);
      if (exists) {
        return prev.map((m) => (m.id === item.id ? item : m));
      }
      return [item, ...prev];
    });
  };

  const handleDelete = (id) => {
    setMilestones((prev) => prev.filter((m) => m.id !== id));
  };

  const handleEdit = (item) => {
    setEditItem(item);
    setIsUploadOpen(true);
  };

  const handleModalClose = () => {
    setIsUploadOpen(false);
    setEditItem(null);
  };

  const viewTitle = {
    dashboard: 'Vault',
    achievements: 'Achievements',
    projects: 'Projects',
    logs: 'Dev-Log',
  }[activeView] ?? 'Vault';

  const renderView = () => {
    const commonProps = { milestones, onDelete: handleDelete, onEdit: handleEdit };
    switch (activeView) {
      case 'achievements':
        return <AchievementsView {...commonProps} />;
      case 'projects':
        return <ProjectsView {...commonProps} />;
      case 'logs':
        return <LogsView {...commonProps} />;
      default:
        return <Dashboard {...commonProps} stats={stats} />;
    }
  };

  return (
    <Layout
      activeView={activeView}
      onNavigate={(nextView) => {
        if (nextView === 'upload') {
          setEditItem(null);
          setIsUploadOpen(true);
          return;
        }
        setActiveView(nextView);
      }}
    >
      {/* Page header */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">Personal Archive</p>
          <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">{viewTitle}</h2>
        </div>
        <button
          type="button"
          onClick={() => { setEditItem(null); setIsUploadOpen(true); }}
          className="hidden rounded-full border border-zinc-800/80 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/10 md:inline-flex items-center gap-2"
        >
          <span className="text-emerald-400 text-base leading-none">+</span>
          Add milestone
        </button>
      </div>

      {/* Active view */}
      {renderView()}

      {/* Upload / Edit modal */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={handleModalClose}
        onSave={handleSave}
        editItem={editItem}
      />
    </Layout>
  );
};

export default App;
