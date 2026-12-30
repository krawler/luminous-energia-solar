'use client';

import { useState, FormEvent } from 'react';
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, type PropertyType } from './LuminaData';

interface ContactSectionProps {
  propertyType: PropertyType;
  onPropertyTypeChange: (value: PropertyType) => void;
  bill: string;
  onBillChange: (value: string) => void;
}

interface FieldErrors {
  name?: boolean;
  whatsapp?: boolean;
  city?: boolean;
  bill?: boolean;
}

function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function ContactSection({
  propertyType,
  onPropertyTypeChange,
  bill,
  onBillChange,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [previewText, setPreviewText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const waDigits = whatsapp.replace(/\D/g, '');
    const billVal = parseFloat(bill);

    const nextErrors: FieldErrors = {
      name: name.trim().length < 3,
      whatsapp: waDigits.length < 10,
      city: city.trim().length < 2,
      bill: Number.isNaN(billVal) || billVal < 100,
    };

    setErrors(nextErrors);

    if (
      nextErrors.name ||
      nextErrors.whatsapp ||
      nextErrors.city ||
      nextErrors.bill
    ) {
      setPreviewText(null);
      return;
    }

    const lines = [
      'Olá, equipe Lumina Solar! Gostaria de solicitar um orçamento:',
      `• Nome: ${name.trim()}`,
      `• WhatsApp: ${whatsapp.trim()}`,
      `• Cidade: ${city.trim()}`,
      `• Tipo de imóvel: ${propertyType}`,
      `• Conta média mensal: R$ ${billVal.toFixed(2).replace('.', ',')}`,
    ];
    if (message.trim()) {
      lines.push(`• Mensagem: ${message.trim()}`);
    }
    setPreviewText(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!previewText) return;
    try {
      await navigator.clipboard.writeText(previewText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <section
      id="contato"
      className="bg-surface-container-low py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left info column */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2
              className="font-display text-[28px] lg:text-[36px] leading-[1.22] font-bold tracking-[-0.015em] text-on-surface"
              style={{ textWrap: 'balance' }}
            >
              Solicite seu orçamento
            </h2>
            <p className="text-[16px] leading-[1.6] text-on-surface-variant">
              Preencha os dados ao lado para preparar sua solicitação de
              orçamento. Nesta versão de demonstração, você pode revisar e abrir
              a mensagem pronta para o WhatsApp configurável.
            </p>
          </div>

          <div className="p-6 rounded-[16px] bg-surface border border-outline-variant flex flex-col gap-5">
            <div className="flex items-start gap-3">
              <Building2
                className="w-5 h-5 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-[16px] font-semibold text-on-surface">
                  Área de atendimento
                </p>
                <p className="text-[14px] text-on-surface-variant mt-0.5">
                  Campinas e região metropolitana — São Paulo
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageCircle
                className="w-5 h-5 text-primary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-[16px] font-semibold text-on-surface">
                  Atendimento via WhatsApp
                </p>
                <p className="text-[14px] text-on-surface-variant mt-0.5">
                  Número de destino configurável no código para implantação real.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right form card */}
        <div className="lg:col-span-7 bg-surface rounded-[24px] p-6 sm:p-8 border border-outline-variant">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-on-surface">
                  Nome completo *
                </span>
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: false }));
                  }}
                  aria-invalid={errors.name ? 'true' : undefined}
                  placeholder="Ex.: Mariana Oliveira"
                  className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
                {errors.name && (
                  <span role="alert" className="text-[13px] text-error">
                    Informe seu nome completo.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-on-surface">
                  WhatsApp *
                </span>
                <input
                  type="tel"
                  name="whatsapp"
                  inputMode="tel"
                  value={whatsapp}
                  onChange={(e) => {
                    setWhatsapp(formatBrazilPhone(e.target.value));
                    if (errors.whatsapp)
                      setErrors((p) => ({ ...p, whatsapp: false }));
                  }}
                  aria-invalid={errors.whatsapp ? 'true' : undefined}
                  placeholder="(19) 90000-0000"
                  className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[15px] text-on-surface tabular-nums placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
                {errors.whatsapp && (
                  <span role="alert" className="text-[13px] text-error">
                    Informe um número de WhatsApp válido com DDD.
                  </span>
                )}
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-on-surface">
                  Cidade *
                </span>
                <input
                  type="text"
                  name="city"
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (errors.city) setErrors((p) => ({ ...p, city: false }));
                  }}
                  aria-invalid={errors.city ? 'true' : undefined}
                  placeholder="Ex.: Campinas"
                  className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
                {errors.city && (
                  <span role="alert" className="text-[13px] text-error">
                    Informe sua cidade.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-on-surface">
                  Tipo de imóvel *
                </span>
                <select
                  name="property"
                  value={propertyType}
                  onChange={(e) =>
                    onPropertyTypeChange(e.target.value as PropertyType)
                  }
                  className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[15px] text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                  <option value="Residencial">Residencial</option>
                  <option value="Comercial">Comercial</option>
                  <option value="Manutenção">Manutenção</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold text-on-surface">
                  Conta média (R$) *
                </span>
                <input
                  type="number"
                  name="bill"
                  min={100}
                  value={bill}
                  onChange={(e) => {
                    onBillChange(e.target.value);
                    if (errors.bill) setErrors((p) => ({ ...p, bill: false }));
                  }}
                  aria-invalid={errors.bill ? 'true' : undefined}
                  placeholder="Ex.: 650"
                  className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[15px] text-on-surface tabular-nums placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
                {errors.bill && (
                  <span role="alert" className="text-[13px] text-error">
                    Informe o valor aproximado da conta.
                  </span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-on-surface">
                Mensagem
              </span>
              <textarea
                name="message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Conte brevemente sobre seu telhado, horário preferido ou dúvida técnica."
                className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[15px] text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-y"
              />
            </label>

            <button
              type="submit"
              className="mt-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] bg-primary text-on-primary text-[15px] font-semibold transition-colors duration-150 hover:bg-tertiary whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Send className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
              <span>Preparar WhatsApp</span>
            </button>

            {previewText && (
              <div className="mt-2 p-5 rounded-[14px] bg-primary-container border border-primary/30 flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="w-5 h-5 text-primary shrink-0"
                    aria-hidden="true"
                  />
                  <p className="text-[16px] font-semibold text-on-primary-container">
                    Dados validados com sucesso!
                  </p>
                </div>

                <p className="text-[13px] text-on-primary-container">
                  Prévia da mensagem preparada para WhatsApp (modo demonstração —
                  destino configurável):
                </p>

                <pre className="p-3.5 rounded-[10px] bg-surface text-on-surface text-[13px] leading-[1.6] whitespace-pre-wrap border border-outline-variant font-body">
                  {previewText}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(previewText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[10px] bg-primary text-on-primary text-[14px] font-semibold hover:bg-tertiary transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Abrir mensagem no WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[10px] border border-primary/30 bg-surface text-on-surface text-[14px] font-semibold hover:bg-surface-container-low transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Copiar mensagem</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
