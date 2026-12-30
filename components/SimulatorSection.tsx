'use client';

import { useState, FormEvent } from 'react';
import { Calculator } from 'lucide-react';
import { formatBRL, type PropertyType } from './LuminaData';

interface SimulatorSectionProps {
  onRequestEvaluation: (data: { bill: string; propertyType: PropertyType }) => void;
}

export default function SimulatorSection({
  onRequestEvaluation,
}: SimulatorSectionProps) {
  const [billInput, setBillInput] = useState<string>('650');
  const [propertyType, setPropertyType] = useState<PropertyType>('Residencial');
  const [reductionPct, setReductionPct] = useState<number>(85);
  const [justCalculated, setJustCalculated] = useState<boolean>(false);

  const numericBill = Math.max(0, parseFloat(billInput) || 0);
  const monthlySavings = numericBill * (reductionPct / 100);
  const annualSavings = monthlySavings * 12;
  const remainingMonthly = Math.max(0, numericBill - monthlySavings);
  // Rough Campinas illustrative system size based on ~R$ 0.85/kWh & ~125 kWh/kWp/month
  const estimatedKwp =
    numericBill > 0 ? Math.max(1.8, (numericBill / 0.85) / 125) : 0;

  const sliderProgress = ((reductionPct - 60) / (92 - 60)) * 100;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setJustCalculated(true);
    setTimeout(() => setJustCalculated(false), 600);
  };

  return (
    <section
      id="simulador"
      className="bg-tertiary text-on-tertiary py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left copy */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <p className="text-[13px] font-semibold text-secondary tracking-wide">
            Simulação interativa
          </p>

          <h2
            className="font-display text-[28px] lg:text-[36px] leading-[1.22] font-bold tracking-[-0.015em] text-on-tertiary"
            style={{ textWrap: 'balance' }}
          >
            Estime sua economia com energia solar
          </h2>

          <p className="text-[16px] leading-[1.6] text-on-tertiary/85">
            Informe o valor médio da sua conta mensal e ajuste a hipótese de
            redução para visualizar uma estimativa de economia mensal e anual.
          </p>

          <p className="text-[14px] leading-[1.6] text-on-tertiary/75 border-t border-on-tertiary/15 pt-4">
            Esta é uma simulação ilustrativa. A economia real depende do
            consumo, das condições do imóvel e das regras aplicáveis.
          </p>
        </div>

        {/* Right calculator card */}
        <div className="lg:col-span-7 bg-surface text-on-surface rounded-[24px] p-6 sm:p-8 border border-outline-variant">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-on-surface">
                  Valor médio mensal da conta (R$)
                </span>
                <input
                  type="number"
                  min={150}
                  step={50}
                  value={billInput}
                  onChange={(e) => setBillInput(e.target.value)}
                  className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[16px] text-on-surface tabular-nums focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-on-surface">
                  Tipo de imóvel
                </span>
                <select
                  value={propertyType}
                  onChange={(e) =>
                    setPropertyType(e.target.value as PropertyType)
                  }
                  className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[16px] text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                  <option value="Residencial">Residencial</option>
                  <option value="Comercial">Comercial</option>
                </select>
              </label>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="sim-reduction-range"
                  className="text-[13px] font-semibold text-on-surface"
                >
                  Hipótese de redução na conta (ajustável)
                </label>
                <span className="text-[15px] font-semibold text-primary tabular-nums">
                  {reductionPct}%
                </span>
              </div>

              <input
                id="sim-reduction-range"
                type="range"
                min={60}
                max={92}
                step={1}
                value={reductionPct}
                onChange={(e) => setReductionPct(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #087F5B ${sliderProgress}%, #E1E3E2 ${sliderProgress}%)`,
                }}
                className="w-full lumina-slider cursor-pointer"
              />

              <div className="flex justify-between text-[12px] text-on-surface-variant font-medium">
                <span>60% (conservador)</span>
                <span className="hidden sm:inline">85% (padrão ilustrativo)</span>
                <span>92% (otimizado)</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[10px] bg-primary text-on-primary text-[15px] font-semibold transition-colors duration-150 hover:bg-tertiary whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Calculator className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
                <span>Calcular estimativa</span>
              </button>

              <a
                href="#contato"
                onClick={() =>
                  onRequestEvaluation({
                    bill: billInput,
                    propertyType,
                  })
                }
                className="inline-flex items-center justify-center px-6 py-3 rounded-[10px] border border-outline-variant bg-surface-container-low text-on-surface text-[15px] font-semibold transition-colors duration-150 hover:bg-surface-container-high whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Solicitar avaliação personalizada
              </a>
            </div>

            {/* Results */}
            <div className="flex flex-col gap-4 pt-5 border-t border-outline-variant">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className={`p-5 rounded-[14px] bg-primary-container transition-transform duration-150 ${
                    justCalculated ? 'scale-[1.01]' : 'scale-100'
                  }`}
                >
                  <span className="text-[13px] font-semibold text-on-primary-container">
                    Economia mensal estimada
                  </span>
                  <p className="font-display text-[26px] leading-[1.2] font-semibold text-on-primary-container tabular-nums mt-1">
                    {formatBRL(monthlySavings)}
                  </p>
                </div>

                <div
                  className={`p-5 rounded-[14px] bg-secondary-container transition-transform duration-150 ${
                    justCalculated ? 'scale-[1.01]' : 'scale-100'
                  }`}
                >
                  <span className="text-[13px] font-semibold text-on-secondary-container">
                    Economia anual estimada
                  </span>
                  <p className="font-display text-[26px] leading-[1.2] font-semibold text-on-secondary-container tabular-nums mt-1">
                    {formatBRL(annualSavings)}
                  </p>
                </div>
              </div>

              {/* Compact comparison bar */}
              <div className="flex flex-col gap-2 pt-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-on-surface-variant">
                  <span>
                    Conta residual estimada:{' '}
                    <strong className="text-on-surface tabular-nums">
                      {formatBRL(remainingMonthly)}/mês
                    </strong>
                  </span>
                  <span className="tabular-nums">
                    Porte estimado: ~{estimatedKwp.toFixed(1).replace('.', ',')} kWp
                  </span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full bg-surface-container-high overflow-hidden flex"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-primary transition-all duration-200"
                    style={{ width: `${reductionPct}%` }}
                  />
                  <div
                    className="h-full bg-secondary transition-all duration-200"
                    style={{ width: `${100 - reductionPct}%` }}
                  />
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
