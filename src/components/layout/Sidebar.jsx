import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import LogoBravo from "./LogoBravo";
import { NAV_PRINCIPAL, NAV_SECUNDARIA, filtrarPorPermissao } from "@/lib/navegacao";
import { VERSAO_APP } from "@/lib/base-conhecimento-dados";

function ItemNav({ item, ativo, recolhida }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      title={item.label}
      className={`flex items-center gap-3 h-11 px-3 rounded-xl text-sm font-medium transition-colors ${
        ativo
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      } ${recolhida ? "justify-center px-0" : ""}`}
    >
      <Icon className={`w-5 h-5 shrink-0 ${ativo ? "stroke-[2.2]" : ""}`} />
      {!recolhida && <span className="truncate">{item.label}</span>}
    </Link>
  );
}

export default function Sidebar({ admin, recolhida, onToggle }) {
  const { pathname } = useLocation();
  const principais = filtrarPorPermissao(NAV_PRINCIPAL, admin);
  const secundarias = filtrarPorPermissao(NAV_SECUNDARIA, admin);

  return (
    <aside
      className={`hidden md:flex md:flex-col md:sticky md:top-0 md:h-screen border-r border-border bg-sidebar shrink-0 transition-[width] duration-200 ${
        recolhida ? "md:w-[84px]" : "md:w-[264px]"
      }`}
    >
      <div className={`flex items-center h-16 border-b border-border ${recolhida ? "justify-center px-2" : "px-4"}`}>
        <Link to="/" className="flex items-center min-w-0">
          {recolhida ? (
            <span className="text-brand font-heading font-bold text-2xl">B!</span>
          ) : (
            <LogoBravo appName="Harvest Track" height={30} />
          )}
        </Link>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {principais.map((item) => (
          <ItemNav
            key={item.to}
            item={item}
            ativo={pathname === item.to}
            recolhida={recolhida}
          />
        ))}

        <div className="my-3 border-t border-border" />

        {secundarias.map((item) => (
          <ItemNav
            key={item.to}
            item={item}
            ativo={pathname === item.to}
            recolhida={recolhida}
          />
        ))}
      </nav>

      <div className="border-t border-border px-3 py-3 space-y-2">
        <button
          onClick={onToggle}
          className={`flex items-center gap-2 w-full h-9 rounded-xl text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors ${
            recolhida ? "justify-center" : "px-2"
          }`}
          title={recolhida ? "Expandir menu" : "Recolher menu"}
        >
          {recolhida ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          {!recolhida && <span>Recolher</span>}
        </button>
        {!recolhida && (
          <p className="px-2 text-[11px] text-muted-foreground tabular-nums">
            Harvest Track Go · v{VERSAO_APP}
          </p>
        )}
      </div>
    </aside>
  );
}