'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-tertiary/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface text-on-surface rounded-[20px] max-w-lg w-full p-6 sm:p-7 border border-outline-variant shadow-xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-4">
              <h3
                id="privacy-modal-title"
                className="font-display text-[20px] font-semibold text-on-surface"
              >
                Política de Privacidade
              </h3>
              <button
                type="button"
                onClick={onClose}
                autoFocus
                aria-label="Fechar política de privacidade"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="text-[15px] leading-[1.6] text-on-surface-variant">
              Esta página é um modelo de demonstração da marca fictícia Lumina
              Solar. Os dados informados no formulário ou no simulador são
              processados localmente no navegador apenas para preparar a prévia de
              mensagem para WhatsApp e não são armazenados em servidor.
            </p>
            <p className="text-[14px] leading-[1.6] text-on-surface-variant">
              Ao publicar a versão final, substitua este texto pela política de
              privacidade oficial da empresa em conformidade com a LGPD.
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
