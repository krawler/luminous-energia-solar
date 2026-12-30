'use client';

import { motion } from 'motion/react';
import { ArrowRight, Calculator, Zap } from 'lucide-react';
import SolarImage from './SolarImage';

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="bg-surface py-12 md:py-16 lg:py-20 border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left copy column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col justify-center gap-6"
        >
          <p className="text-[13px] font-semibold text-primary tracking-wide flex flex-wrap items-center gap-2">
            <span>Energia inteligente para o seu futuro</span>
            <span aria-hidden="true" className="text-outline">
              ·
            </span>
            <span className="text-on-surface-variant font-medium">
              Campinas e região, SP
            </span>
          </p>

          <h1
            className="font-display text-[32px] leading-[1.2] sm:text-[42px] lg:text-[48px] font-bold tracking-[-0.02em] text-on-surface"
            style={{ textWrap: 'balance' }}
          >
            Transforme a luz do sol em economia para o seu negócio ou sua casa.
          </h1>

          <p className="text-[18px] leading-[1.6] text-on-surface-variant max-w-[54ch]">
            Projetos de energia solar personalizados para residências e empresas
            em Campinas e região.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-primary text-on-primary text-[15px] font-semibold transition-colors duration-150 hover:bg-tertiary whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Calculator className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
              <span>Solicitar orçamento gratuito</span>
            </a>

            <a
              href="#servicos"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] border border-outline-variant bg-surface text-on-surface text-[15px] font-semibold transition-colors duration-150 hover:bg-surface-container-low whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <span>Conhecer nossos serviços</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-outline-variant">
            <div>
              <p className="font-display text-[19px] font-semibold text-primary leading-snug">
                Campinas e região
              </p>
              <p className="text-[14px] text-on-surface-variant mt-0.5">
                Atendimento local SP
              </p>
            </div>
            <div>
              <p className="font-display text-[19px] font-semibold text-primary leading-snug">
                Sob medida
              </p>
              <p className="text-[14px] text-on-surface-variant mt-0.5">
                Residencial e comercial
              </p>
            </div>
            <div>
              <p className="font-display text-[19px] font-semibold text-primary leading-snug">
                Suporte completo
              </p>
              <p className="text-[14px] text-on-surface-variant mt-0.5">
                Projeto à manutenção
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right visual showcase column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col"
        >
          <div className="h-full flex flex-col rounded-[24px] overflow-hidden border border-outline-variant bg-surface-container-low">
            <div className="relative w-full aspect-[16/10] lg:flex-1 lg:min-h-[360px]">
              <SolarImage
                src="/images/hero_solar_home_1798648496692.jpg"
                alt="Residência moderna em Campinas com painéis de energia solar fotovoltaica instalados no telhado sob iluminação natural"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                objectPosition="object-center"
              />
            </div>

            <div className="bg-tertiary text-on-tertiary px-6 py-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <Zap
                  className="w-5 h-5 text-secondary shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[14px] text-on-tertiary/95">
                  Sistemas fotovoltaicos com engenharia dedicada
                </span>
              </div>
              <a
                href="#simulador"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-secondary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
              >
                <span>Simular agora</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
