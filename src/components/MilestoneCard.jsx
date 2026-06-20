import React, { useState } from 'react';
import { Edit2, ExternalLink, Image, MoreVertical, Sparkles, Trash2, X } from 'lucide-react';
import { categoryTone, createExpiryLabel } from '../data/mockData';

const MilestoneCard = ({ milestone, onDelete, onEdit }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const tone = categoryTone[milestone.type] ?? categoryTone.log;
  const expiryLabel = createExpiryLabel(milestone.expiryDate);

  return (
    <>
      <article className="group overflow-hidden rounded-[1.75rem] border border-zinc-800/80 bg-zinc-950/40 transition duration-300 hover:-translate-y-1 hover:border-zinc-700">
        <div className={`bg-gradient-to-r ${tone.glowClass} p-[1px]`}>
          <div className="rounded-[1.7rem] bg-zinc-950/80 p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ring-1 ${tone.badgeClass}`}>
                  <Sparkles className="h-3.5 w-3.5" />
                  {tone.label}
                </span>
                <h4 className="mt-3 text-lg font-semibold text-white sm:text-xl">{milestone.title}</h4>
                <p className="mt-2 text-sm leading-6 text-zinc-400">{milestone.description}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {milestone.date && (
                  <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">{milestone.date}</p>
                )}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setMenuOpen((p) => !p)}
                    className="rounded-xl border border-zinc-800/80 bg-white/5 p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                    aria-label="Card options"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>
                  {menuOpen && (
                    <div className="absolute right-0 top-10 z-20 w-40 overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900 shadow-xl shadow-black/40">
                      <button
                        type="button"
                        onClick={() => { setMenuOpen(false); onEdit?.(milestone); }}
                        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
                      >
                        <Edit2 className="h-4 w-4" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => { setMenuOpen(false); onDelete?.(milestone.id); }}
                        className="flex w-full items-center gap-3 px-4 py-3 text-sm text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
                      >
                        <Trash2 className="h-4 w-4" /> Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {expiryLabel && (
              <div className="mt-4 rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
                ⚠ Expiry Alert: {expiryLabel}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2">
              {milestone.technologies?.map((tech) => (
                <span key={tech} className="rounded-full border border-zinc-800/80 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
              <div
                className="overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/70 cursor-pointer"
                onClick={() => milestone.media && setLightboxOpen(true)}
              >
                {milestone.media ? (
                  <img
                    src={milestone.media}
                    alt={milestone.title}
                    className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-44 w-full items-center justify-center text-zinc-600">
                    <Image className="h-8 w-8" />
                  </div>
                )}
              </div>
              <div className="flex min-w-[140px] flex-row gap-3 sm:flex-col">
                <button
                  type="button"
                  onClick={() => milestone.media && setLightboxOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-800/80 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10 disabled:opacity-40"
                  disabled={!milestone.media}
                >
                  <Image className="h-4 w-4" />
                  Preview
                </button>
                <a
                  href={milestone.link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-zinc-800/80 bg-white/5 px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/10 ${!milestone.link ? 'pointer-events-none opacity-40' : ''}`}
                >
                  <ExternalLink className="h-4 w-4" />
                  Open
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className="absolute top-5 right-5 rounded-full border border-zinc-700 bg-zinc-900 p-2 text-zinc-300 hover:bg-zinc-800"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close preview"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={milestone.media}
            alt={milestone.title}
            className="max-h-[85vh] max-w-full rounded-3xl shadow-2xl shadow-black/60 object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};

export default MilestoneCard;
