'use client';

import { motion } from 'motion/react';
import { PROCESS_STEPS } from './LuminaData';

export default function ProcessSection() {
  return (
    <section
      id="como-funciona"
      className="bg-surface-container-low py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-2.5">
          <h2
            className="font-display text-[28px] lg:text-[36px] leading-[1.22] font-bold tracking-[-0.015em] text-on-surface"
            style={{ textWrap: 'balance' }}
          >
            Da análise à instalação
          </h2>
          <p className="text-[16px] leading-[1.6] text-on-surface-variant">
            Um processo transparente em quatro etapas para você gerar sua própria
            energia sem complicações.
          </p>
        </div>

        <div className="relative">
          {/* Connector line desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-7 left-12 right-12 h-[2px] bg-outline-variant"
          />
          {/* Connector line mobile */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-7 bottom-7 left-7 w-[2px] bg-outline-variant"
          />

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.3,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex lg:flex-col items-start gap-4 h-full"
              >
                <div
                  className={`w-14 h-14 rounded-full font-display text-[20px] font-semibold flex items-center justify-center shrink-0 ring-4 ring-surface-container-low tabular-nums ${
                    step.highlight
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-primary text-on-primary'
                  }`}
                >
                  {step.number}
                </div>

                <div className="p-6 rounded-[16px] bg-surface border border-outline-variant flex-1 w-full">
                  <h3 className="text-[17px] leading-[1.4] font-semibold text-on-surface mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-on-surface-variant">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
