import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MoreHorizontal, X } from "lucide-react";
import { NAV_PRINCIPAL, NAV_SECUNDARIA, filtrarPorPermissao } from "@/lib/navegacao";

export default function MobileNav({ admin }) {
  const { pathname } = useLocation();
  const [aberto, setAberto] = useState(false);

  const principais = filtrarPorPermissao(NAV_PRINCIPAL, admin);
  const fixos = principais.slice(0, 4);
  const restantes = principais.slice(4);
  const secundarias = filtrarPorPermissao(NAV_SECUNDARIA, admin);
  const itensDrawer = [...restantes, ...secundarias];

  const linkClass = (ativo) =>
    `flex flex-col items-center justify-center gap-1 flex-1 min-h-[48px] transition-colors ${
      ativo ? "text-primary" : "text-muted-foreground"
    }`;

  return (
    <>
      {aberto && (
        <div className="md:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setAberto(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl border-t border-border p-5 pb-8 space-y-2 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-2">
              <p className="font-heading text-lg font-bold">Mais</p>
              <button
                onClick={() => setAberto(false)}
                className="w-10 h-10 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl hover:bg-muted text-muted-foreground"
                aria-label="Fechar menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {itensDrawer.map((item) => {
              const Icon = item.icon;
              const ativo = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setAberto(false)}
                  className={`flex items-center gap-3 h-12 px-3 rounded-xl text-sm font-medium transition-colors ${
                    ativo ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-lg border-t border-border">
        <div className="flex items-stretch">
          {fixos.map((item) => {
            const Icon = item.icon;
            const ativo = pathname === item.to;
            return (
              <Link key={item.to} to={item.to} className={linkClass(ativo)}>
                <Icon className={`w-5 h-5 ${ativo ? "stroke-[2.5]" : ""}`} />
                <span className="text-[10px] font-semibold">{item.label}</span>
              </Link>
            );
          })}

          <button onClick={() => setAberto(true)} className={linkClass(false)}>
            <MoreHorizontal className="w-5 h-5" />
            <span className="text-[10px] font-semibold">Mais</span>
          </button>
        </div>
        <div className="h-safe-area-bottom" />
      </nav>
    </>
  );
}