'use client';

import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from './LuminaData';
import SolarImage from './SolarImage';

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'residencial', label: 'Residenciais' },
  { id: 'comercial', label: 'Comerciais' },
];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('todos');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleProjects =
    filter === 'todos'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const activeProject: ProjectItem | null =
    selectedIndex !== null ? visibleProjects[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleProjects.length) % visibleProjects.length
    );
  }, [visibleProjects.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleProjects.length
    );
  }, [visibleProjects.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const handleFilterChange = (next: ProjectCategory) => {
    setFilter(next);
    setSelectedIndex(null);
  };

  return (
    <section id="projetos" className="bg-surface py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2.5">
            <h2
              className="font-display text-[28px] lg:text-[36px] leading-[1.22] font-bold tracking-[-0.015em] text-on-surface"
              style={{ textWrap: 'balance' }}
            >
              Inspire-se com nossas soluções
            </h2>
            <p className="text-[16px] leading-[1.6] text-on-surface-variant">
              Galeria com exemplos ilustrativos de demonstração para residências
              e empresas em Campinas e região. Clique em qualquer imagem para
              ampliar.
            </p>
          </div>

          {/* Interactive filter segmented buttons */}
          <div
            role="group"
            aria-label="Filtrar projetos por categoria"
            className="inline-flex items-center gap-1 p-1 rounded-[12px] bg-surface-container-low self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleFilterChange(opt.id)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-[9px] text-[13px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    active
                      ? 'bg-primary text-on-primary'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high/60'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.button
                key={project.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedIndex(idx)}
                className="group text-left overflow-hidden rounded-[16px] bg-surface border border-outline-variant transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 flex flex-col"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container-low">
                  <SolarImage
                    src={project.image}
                    alt={project.alt}
                    objectPosition={project.objectPosition || 'object-center'}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-5 flex items-center justify-between gap-3 w-full">
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-primary flex items-center gap-1.5">
                      <span>{project.categoryLabel}</span>
                      <span aria-hidden="true" className="text-outline">
                        ·
                      </span>
                      <span className="tabular-nums text-on-surface-variant">
                        {project.power}
                      </span>
                    </p>
                    <h3 className="text-[17px] leading-[1.35] font-semibold text-on-surface mt-0.5 truncate">
                      {project.title}
                    </h3>
                    <p className="text-[13px] text-on-surface-variant mt-0.5">
                      {project.location} · Demonstração
                    </p>
                  </div>
                  <ZoomIn
                    className="w-5 h-5 text-primary shrink-0 transition-transform duration-150 group-hover:scale-110"
                    aria-hidden="true"
                  />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Dialog */}
      <AnimatePresence>
        {activeProject && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-tertiary/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface text-on-surface rounded-[20px] max-w-3xl w-full overflow-hidden border border-outline-variant shadow-xl"
            >
              <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-outline-variant">
                <div>
                  <h3
                    id="lightbox-title"
                    className="font-display text-[19px] sm:text-[20px] font-semibold text-on-surface"
                  >
                    {activeProject.fullTitle}
                  </h3>
                  <p className="text-[14px] text-on-surface-variant mt-0.5">
                    {activeProject.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Fechar ampliação"
                  autoFocus
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative w-full aspect-[16/10] bg-surface-container-low">
                <SolarImage
                  src={activeProject.image}
                  alt={activeProject.fullTitle}
                  objectPosition={activeProject.objectPosition || 'object-center'}
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>

              {visibleProjects.length > 1 && (
                <div className="flex items-center justify-between px-6 py-3 bg-surface border-t border-outline-variant">
                  <span className="text-[13px] text-on-surface-variant tabular-nums">
                    {selectedIndex + 1} de {visibleProjects.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Projeto anterior"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ChevronLeft className="w-4.5 h-4.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Próximo projeto"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <ChevronRight className="w-4.5 h-4.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
