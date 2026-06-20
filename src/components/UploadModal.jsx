import React, { useEffect, useRef, useState } from 'react';
import { Plus, X } from 'lucide-react';

const EMPTY_FORM = {
  title: '',
  type: 'certificate',
  description: '',
  technologies: [],
  date: '',
  expiryDate: '',
  media: '',
  link: '',
};

const UploadModal = ({ isOpen, onClose, onSave, editItem = null }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [techInput, setTechInput] = useState('');
  const [errors, setErrors] = useState({});
  const firstInputRef = useRef(null);

  // Populate form when editing
  useEffect(() => {
    if (editItem) {
      setForm({
        title: editItem.title ?? '',
        type: editItem.type ?? 'certificate',
        description: editItem.description ?? '',
        technologies: editItem.technologies ?? [],
        date: editItem.date ?? '',
        expiryDate: editItem.expiryDate ?? '',
        media: editItem.media ?? '',
        link: editItem.link ?? '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
    setTechInput('');
  }, [editItem, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => firstInputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const set = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const addTech = () => {
    const trimmed = techInput.trim();
    if (trimmed && !form.technologies.includes(trimmed)) {
      set('technologies', [...form.technologies, trimmed]);
    }
    setTechInput('');
  };

  const removeTech = (tech) => {
    set('technologies', form.technologies.filter((t) => t !== tech));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.date) errs.date = 'Date is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    onSave({
      ...(editItem ? { id: editItem.id } : { id: Date.now() }),
      ...form,
      technologies: form.technologies.filter(Boolean),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-black/70 backdrop-blur-md sm:items-center sm:px-4 sm:py-4">
      <div className="absolute inset-0" onClick={onClose} />
      <div className="relative z-10 flex h-[100dvh] w-full max-w-2xl flex-col overflow-hidden rounded-none border border-zinc-800/80 bg-zinc-950 shadow-2xl shadow-black/40 sm:h-auto sm:min-h-0 sm:rounded-[2rem]">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800/80 px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
              {editItem ? 'Edit entry' : 'Upload entry'}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white">
              {editItem ? 'Update milestone' : 'Add a new milestone'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-zinc-800/80 bg-white/5 p-2 text-zinc-300 hover:bg-white/10"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-auto p-5">
          <div className="grid gap-4 sm:grid-cols-2">

            {/* Title */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-zinc-500">
                Title <span className="text-red-400">*</span>
              </label>
              <input
                ref={firstInputRef}
                value={form.title}
                onChange={(e) => set('title', e.target.value)}
                className={`w-full rounded-2xl border bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 transition focus:border-zinc-600 focus:bg-white/[0.06] ${errors.title ? 'border-red-500/60' : 'border-zinc-800/80'}`}
                placeholder="e.g. AWS Solutions Architect"
              />
              {errors.title && <p className="mt-1 text-xs text-red-400">{errors.title}</p>}
            </div>

            {/* Type */}
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-zinc-500">Type</label>
              <select
                value={form.type}
                onChange={(e) => set('type', e.target.value)}
                className="w-full rounded-2xl border border-zinc-800/80 bg-zinc-900 px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-600"
              >
                <option value="certificate">Certificate</option>
                <option value="project">Project</option>
                <option value="log">Dev Log</option>
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-zinc-500">
                Date <span className="text-red-400">*</span>
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => set('date', e.target.value)}
                className={`w-full rounded-2xl border bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-600 focus:bg-white/[0.06] ${errors.date ? 'border-red-500/60' : 'border-zinc-800/80'} [color-scheme:dark]`}
              />
              {errors.date && <p className="mt-1 text-xs text-red-400">{errors.date}</p>}
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-zinc-500">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) => set('description', e.target.value)}
                className={`min-h-24 w-full rounded-2xl border bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 transition focus:border-zinc-600 focus:bg-white/[0.06] resize-none ${errors.description ? 'border-red-500/60' : 'border-zinc-800/80'}`}
                placeholder="Describe this milestone..."
              />
              {errors.description && <p className="mt-1 text-xs text-red-400">{errors.description}</p>}
            </div>

            {/* Technologies */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-zinc-500">Technologies / Tags</label>
              <div className="flex gap-2">
                <input
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTech(); } }}
                  className="flex-1 rounded-2xl border border-zinc-800/80 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 transition focus:border-zinc-600 focus:bg-white/[0.06]"
                  placeholder="e.g. React (press Enter to add)"
                />
                <button
                  type="button"
                  onClick={addTech}
                  className="flex items-center justify-center rounded-2xl border border-zinc-800/80 bg-white/5 px-4 py-3 text-zinc-300 transition hover:bg-white/10"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              {form.technologies.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {form.technologies.map((tech) => (
                    <span key={tech} className="inline-flex items-center gap-1.5 rounded-full border border-zinc-700 bg-white/[0.06] pl-3 pr-2 py-1 text-xs text-zinc-300">
                      {tech}
                      <button type="button" onClick={() => removeTech(tech)} className="text-zinc-500 hover:text-red-400">
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Media URL */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-zinc-500">Image URL</label>
              <input
                value={form.media}
                onChange={(e) => set('media', e.target.value)}
                className="w-full rounded-2xl border border-zinc-800/80 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 transition focus:border-zinc-600 focus:bg-white/[0.06]"
                placeholder="https://..."
              />
              {form.media && (
                <img src={form.media} alt="preview" className="mt-2 h-24 w-full rounded-2xl object-cover opacity-80" onError={(e) => (e.target.style.display = 'none')} />
              )}
            </div>

            {/* Link */}
            <div className={form.type === 'certificate' ? '' : 'sm:col-span-2'}>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-zinc-500">External Link</label>
              <input
                value={form.link}
                onChange={(e) => set('link', e.target.value)}
                className="w-full rounded-2xl border border-zinc-800/80 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none placeholder:text-zinc-500 transition focus:border-zinc-600 focus:bg-white/[0.06]"
                placeholder="https://github.com/..."
              />
            </div>

            {/* Expiry Date — only for certificates */}
            {form.type === 'certificate' && (
              <div>
                <label className="mb-1.5 block text-xs uppercase tracking-[0.2em] text-zinc-500">Expiry Date</label>
                <input
                  type="date"
                  value={form.expiryDate}
                  onChange={(e) => set('expiryDate', e.target.value)}
                  className="w-full rounded-2xl border border-zinc-800/80 bg-white/[0.04] px-4 py-3 text-sm text-white outline-none transition focus:border-zinc-600 focus:bg-white/[0.06] [color-scheme:dark]"
                />
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-2xl border border-zinc-800/80 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-2xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300 active:scale-[0.98]"
            >
              {editItem ? 'Update milestone' : 'Save to vault'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadModal;
