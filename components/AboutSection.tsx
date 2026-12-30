'use client';

import { motion } from 'motion/react';
import { HardHat, MapPin } from 'lucide-react';
import SolarImage from './SolarImage';

export default function AboutSection() {
  return (
    <section id="sobre" className="bg-surface py-14 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden border border-outline-variant bg-surface-container-low">
            <SolarImage
              src="/images/about_inspection_1798648500474.jpg"
              alt="Profissionais da Lumina Solar realizando inspeção técnica em instalação solar fotovoltaica"
              sizes="(max-width: 1024px) 100vw, 50vw"
              objectPosition="object-center"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-3">
            <h2
              className="font-display text-[28px] lg:text-[36px] leading-[1.22] font-bold tracking-[-0.015em] text-on-surface"
              style={{ textWrap: 'balance' }}
            >
              Conheça a Lumina Solar
            </h2>
            <p className="text-[17px] leading-[1.65] text-on-surface-variant">
              A Lumina Solar nasceu para aproximar a energia solar de residências
              e empresas. Trabalhamos com projetos personalizados e soluções
              voltadas à eficiência energética, à sustentabilidade e à economia.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-[16px] bg-surface-container-low border border-outline-variant flex items-start gap-3">
              <HardHat
                className="w-5 h-5 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-[16px] font-semibold text-on-surface">
                  Engenharia própria
                </h3>
                <p className="text-[14px] leading-[1.5] text-on-surface-variant mt-1">
                  Dimensionamento técnico conforme o perfil de consumo.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-[16px] bg-surface-container-low border border-outline-variant flex items-start gap-3">
              <MapPin
                className="w-5 h-5 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-[16px] font-semibold text-on-surface">
                  Atuação regional
                </h3>
                <p className="text-[14px] leading-[1.5] text-on-surface-variant mt-1">
                  Campinas, Valinhos, Vinhedo, Indaiatuba e região.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
