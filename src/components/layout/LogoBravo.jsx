import React from "react";

// Vetor oficial da marca Bravo! — mantido intacto.
// Para trocar pelo SVG oficial do Manual, substitua apenas esta constante.
export const BRAVO_LOGO_PATH =
  "M12 1.6c3.9 2.4 6.4 6.3 6.4 10.6 0 4.6-2.9 8.6-6.4 10.2-3.5-1.6-6.4-5.6-6.4-10.2C5.6 7.9 8.1 4 12 1.6Zm0 2.6c-2.6 1.9-4.1 4.8-4.1 8 0 3.2 1.5 6.1 4.1 7.9 2.6-1.8 4.1-4.7 4.1-7.9 0-3.2-1.5-6.1-4.1-8Zm0 3.1c1.5 1.3 2.4 3.1 2.4 5 0 1.9-.9 3.7-2.4 5-1.5-1.3-2.4-3.1-2.4-5 0-1.9.9-3.7 2.4-5Z";

/**
 * Assinatura oficial Bravo! | Harvest Track.
 * Tons exclusivamente verdes: #283800 (light) e #7FAE3B (dark) via token `brand`.
 * Altura mínima 30px e respiro de 12px.
 */
export default function LogoBravo({
  appName = "Harvest Track",
  height = 30,
  showDivider = true,
  className = "",
}) {
  const altura = Math.max(30, height);

  return (
    <span
      className={`inline-flex items-center gap-3 text-brand select-none ${className}`}
      style={{ minHeight: altura, paddingLeft: 0, paddingRight: 12 }}
    >
      <svg
        width={altura}
        height={altura}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d={BRAVO_LOGO_PATH} />
      </svg>
      <span className="inline-flex items-baseline gap-2 leading-none whitespace-nowrap">
        <span
          className="font-heading font-bold tracking-tight"
          style={{ fontSize: Math.round(altura * 0.62) }}
        >
          Bravo!
        </span>
        {showDivider && (
          <span className="opacity-40 font-light" style={{ fontSize: Math.round(altura * 0.55) }}>
            |
          </span>
        )}
        {appName && (
          <span
            className="font-body font-semibold uppercase tracking-[0.14em]"
            style={{ fontSize: Math.round(altura * 0.32) }}
          >
            {appName}
          </span>
        )}
      </span>
    </span>
  );
}