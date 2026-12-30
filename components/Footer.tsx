'use client';

import LuminaLogo from './LuminaLogo';

interface FooterProps {
  onOpenPrivacy: () => void;
}

export default function Footer({ onOpenPrivacy }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-tertiary text-on-tertiary pt-14 pb-20 md:pb-12 border-t border-outline-variant/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-on-tertiary/15">
          <div className="md:col-span-5 flex flex-col gap-3">
            <LuminaLogo variant="dark" />
            <p className="text-[17px] font-semibold text-secondary mt-1">
              Energia inteligente para o seu futuro.
            </p>
            <p className="text-[14px] text-on-tertiary/80">
              Área de atuação: Campinas e região — Estado de São Paulo.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="text-[16px] font-semibold text-on-tertiary">
              Navegação
            </h3>
            <nav
              aria-label="Navegação do rodapé"
              className="grid grid-cols-2 gap-2.5 text-[14px]"
            >
              <a
                href="#inicio"
                className="text-on-tertiary/80 hover:text-secondary transition-colors"
              >
                Início
              </a>
              <a
                href="#beneficios"
                className="text-on-tertiary/80 hover:text-secondary transition-colors"
              >
                Benefícios
              </a>
              <a
                href="#servicos"
                className="text-on-tertiary/80 hover:text-secondary transition-colors"
              >
                Serviços
              </a>
              <a
                href="#projetos"
                className="text-on-tertiary/80 hover:text-secondary transition-colors"
              >
                Projetos
              </a>
              <a
                href="#sobre"
                className="text-on-tertiary/80 hover:text-secondary transition-colors"
              >
                Sobre
              </a>
              <a
                href="#contato"
                className="text-on-tertiary/80 hover:text-secondary transition-colors"
              >
                Contato
              </a>
            </nav>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="text-[16px] font-semibold text-on-tertiary">
              Informações
            </h3>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-left text-[14px] text-on-tertiary/80 hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-sm"
            >
              Política de privacidade
            </button>
            <a
              href="#simulador"
              className="text-[14px] text-on-tertiary/80 hover:text-secondary transition-colors"
            >
              Simulador de economia
            </a>
            <a
              href="#faq"
              className="text-[14px] text-on-tertiary/80 hover:text-secondary transition-colors"
            >
              Perguntas frequentes
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-on-tertiary/75">
          <p>
            © {currentYear} Lumina Solar. Todos os direitos reservados. Site de
            demonstração.
          </p>
          <p>Campinas e região · SP</p>
        </div>
      </div>
    </footer>
  );
}
