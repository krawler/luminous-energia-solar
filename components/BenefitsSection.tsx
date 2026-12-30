'use client';

import { motion } from 'motion/react';
import { Leaf, PiggyBank, TrendingUp, Zap } from 'lucide-react';
import { BENEFITS, type BenefitItem } from './LuminaData';

function BenefitIcon({ icon }: { icon: BenefitItem['icon'] }) {
  switch (icon) {
    case 'piggy-bank':
      return <PiggyBank className="w-6 h-6" aria-hidden="true" />;
    case 'leaf':
      return <Leaf className="w-6 h-6" aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className="w-6 h-6" aria-hidden="true" />;
    case 'zap':
      return <Zap className="w-6 h-6" aria-hidden="true" />;
  }
}

export default function BenefitsSection() {
  return (
    <section
      id="beneficios"
      className="bg-surface-container-low py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-2.5">
          <h2
            className="font-display text-[28px] lg:text-[36px] leading-[1.22] font-bold tracking-[-0.015em] text-on-surface"
            style={{ textWrap: 'balance' }}
          >
            Por que escolher a energia solar?
          </h2>
          <p className="text-[16px] leading-[1.6] text-on-surface-variant">
            Uma decisão estratégica para reduzir despesas recorrentes, valorizar
            seu patrimônio e adotar energia limpa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {BENEFITS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full flex flex-col gap-4 p-6 rounded-[16px] bg-surface border border-outline-variant transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div
                className={`w-12 h-12 rounded-[12px] flex items-center justify-center shrink-0 ${
                  item.tone === 'secondary'
                    ? 'bg-secondary-container text-on-secondary-container'
                    : 'bg-primary-container text-on-primary-container'
                }`}
              >
                <BenefitIcon icon={item.icon} />
              </div>

              <div className="flex flex-col gap-1.5">
                <h3
                  className="font-display text-[20px] leading-[1.35] font-semibold text-on-surface"
                  style={{ textWrap: 'balance' }}
                >
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.55] text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
