'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from './LuminaData';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="depoimentos"
      className="bg-surface-container-low py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl flex flex-col gap-2.5">
            <h2
              className="font-display text-[28px] lg:text-[36px] leading-[1.22] font-bold tracking-[-0.015em] text-on-surface"
              style={{ textWrap: 'balance' }}
            >
              Experiências de clientes
            </h2>
            <p className="text-[16px] leading-[1.6] text-on-surface-variant">
              Relatos fictícios apresentados como exemplos demonstrativos da
              jornada com energia solar.
            </p>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Depoimento anterior"
              className="w-10 h-10 rounded-full bg-surface border border-outline-variant text-on-surface inline-flex items-center justify-center hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Próximo depoimento"
              className="w-10 h-10 rounded-full bg-surface border border-outline-variant text-on-surface inline-flex items-center justify-center hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              className={`${
                idx === activeIndex ? 'flex' : 'hidden md:flex'
              } h-full flex-col justify-between gap-5 p-6 rounded-[16px] bg-surface border border-outline-variant`}
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-medium text-on-surface-variant">
                    Exemplo demonstrativo
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-secondary"
                    aria-label="Avaliação ilustrativa 5 de 5"
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 fill-secondary text-secondary"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-[15px] leading-[1.65] text-on-surface-variant">
                  “{item.quote}”
                </p>
              </div>

              <footer className="pt-4 border-t border-outline-variant">
                <p className="text-[16px] font-semibold text-on-surface">
                  {item.author}
                </p>
                <p className="text-[13px] text-on-surface-variant mt-0.5">
                  {item.context}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
