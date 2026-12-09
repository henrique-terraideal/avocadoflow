import React from "react";

// Vetor oficial da marca BRAVO — arquivo original do manual de padronização.
// Usado como imagem para preservar exatamente o desenho aprovado.
const BRAVO_LOGO_URL =
  "https://base44.app/api/apps/6a15d9987651e1f67ffc2aa7/files/mp/public/6a15d9987651e1f67ffc2aa7/869bcb83a8c25c0677005f121ac37528_bravo-logo.svg";

/**
 * Assinatura oficial BRAVO! | Harvest Track.
 * Altura mínima 24px. No modo escuro o wordmark é convertido para branco
 * para manter contraste sobre o fundo verde-escuro.
 */
export default function LogoBravo({ appName = "", height = 30, className = "" }) {
  const altura = Math.max(24, height);

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={BRAVO_LOGO_URL}
        alt="Bravo!"
        style={{ height: altura, width: "auto" }}
        className="shrink-0 dark:brightness-0 dark:invert"
      />
      {appName && (
        <span className="inline-flex items-baseline gap-2 leading-none whitespace-nowrap text-brand">
          <span className="opacity-40 font-light" style={{ fontSize: Math.round(altura * 0.55) }}>
            |
          </span>
          <span
            className="font-body font-semibold uppercase tracking-[0.14em]"
            style={{ fontSize: Math.round(altura * 0.32) }}
          >
            {appName}
          </span>
        </span>
      )}
    </span>
  );
}