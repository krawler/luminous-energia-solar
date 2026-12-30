'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from './LuminaData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-surface py-14 lg:py-20">
      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
        <div className="flex flex-col gap-2.5 text-center">
          <h2
            className="font-display text-[28px] lg:text-[36px] leading-[1.22] font-bold tracking-[-0.015em] text-on-surface"
            style={{ textWrap: 'balance' }}
          >
            Perguntas frequentes
          </h2>
          <p className="text-[16px] leading-[1.6] text-on-surface-variant">
            Respostas diretas sobre instalação, manutenção e funcionamento da
            energia solar.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-[16px] border bg-surface transition-colors duration-150 ${
                  isOpen ? 'border-primary/40' : 'border-outline-variant'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[16px]"
                >
                  <span className="text-[17px] leading-[1.4] font-semibold text-on-surface">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : 'rotate-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-[15px] leading-[1.65] text-on-surface-variant">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
