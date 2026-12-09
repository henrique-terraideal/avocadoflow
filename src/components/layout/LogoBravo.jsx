import React from "react";
import bravoLogo from "@/assets/bravo-logo.svg";

// Proporção oficial do vetor (574.54 x 125.38).
const RATIO = 574.54 / 125.38;

/**
 * Assinatura oficial BRAVO! | Harvest Track.
 * O vetor é empacotado com o app (sem requisição externa).
 * No modo escuro o wordmark é convertido para branco.
 */
export default function LogoBravo({ appName = "", height = 24, className = "" }) {
  const altura = Math.max(20, Math.round(height));
  const largura = Math.round(altura * RATIO);

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src={bravoLogo}
        alt="Bravo!"
        width={largura}
        height={altura}
        style={{ width: largura, height: altura }}
        className="shrink-0 dark:brightness-0 dark:invert"
      />
      {appName && (
        <span className="inline-flex items-baseline gap-1.5 leading-none whitespace-nowrap text-brand">
          <span className="opacity-40 font-light" style={{ fontSize: Math.round(altura * 0.6) }}>
            |
          </span>
          <span
            className="font-body font-semibold uppercase tracking-[0.14em]"
            style={{ fontSize: Math.round(altura * 0.36) }}
          >
            {appName}
          </span>
        </span>
      )}
    </span>
  );
}