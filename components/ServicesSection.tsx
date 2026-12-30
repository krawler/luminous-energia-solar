'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type PropertyType } from './LuminaData';
import SolarImage from './SolarImage';

interface ServicesSectionProps {
  onSelectService: (type: PropertyType) => void;
}

export default function ServicesSection({
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section id="servicos" className="bg-surface py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-2.5">
          <h2
            className="font-display text-[28px] lg:text-[36px] leading-[1.22] font-bold tracking-[-0.015em] text-on-surface"
            style={{ textWrap: 'balance' }}
          >
            Nossas soluções
          </h2>
          <p className="text-[16px] leading-[1.6] text-on-surface-variant">
            Do dimensionamento elétrico à manutenção preventiva, cuidamos de
            cada etapa do seu sistema fotovoltaico.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full flex flex-col justify-between overflow-hidden rounded-[16px] bg-surface border border-outline-variant group"
            >
              <div>
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container-low">
                  <SolarImage
                    src={service.image}
                    alt={service.alt}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <p className="text-[12px] font-semibold text-primary tabular-nums">
                    {service.indexLabel}. {service.prefill}
                  </p>
                  <h3 className="font-display text-[20px] leading-[1.35] font-semibold text-on-surface">
                    {service.title}
                  </h3>
                  <p className="text-[15px] leading-[1.55] text-on-surface-variant">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <a
                  href="#contato"
                  onClick={() => onSelectService(service.prefill)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[10px] bg-primary text-on-primary text-[15px] font-semibold transition-colors duration-150 hover:bg-tertiary whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <span>Solicitar orçamento</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
