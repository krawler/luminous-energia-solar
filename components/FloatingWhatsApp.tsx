'use client';

import { MessageCircle } from 'lucide-react';
import { WHATSAPP_CONFIG, buildWhatsAppUrl } from './LuminaData';

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(WHATSAPP_CONFIG.defaultFloatingMessage);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Solicitar orçamento pelo WhatsApp"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-on-primary shadow-md border border-on-primary/20 transition-transform duration-150 hover:scale-105 hover:bg-tertiary whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="text-[14px] font-semibold hidden sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
