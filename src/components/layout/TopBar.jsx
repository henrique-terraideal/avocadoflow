import React from "react";
import { Link, useLocation } from "react-router-dom";
import { HelpCircle, UserCircle } from "lucide-react";
import LogoBravo from "./LogoBravo";
import ThemeToggle from "./ThemeToggle";
import { tituloDaRota } from "@/lib/navegacao";
import { rotuloPerfil } from "@/lib/permissoes";

export default function TopBar({ user, recolhida = false }) {
  const { pathname } = useLocation();
  const titulo = tituloDaRota(pathname);
  const inicial = user?.full_name?.[0]?.toUpperCase();

  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
      {/* Mobile: 56px */}
      <div className="md:hidden h-14 px-3 flex items-center gap-2">
        <Link to="/" className="flex items-center min-w-0 flex-1">
          <LogoBravo height={22} className="max-w-full" />
        </Link>

        <Link
          to="/ajuda"
          title="Central de Ajuda"
          className="inline-flex items-center justify-center w-10 h-10 min-h-[44px] min-w-[44px] rounded-xl border border-border bg-card text-foreground hover:bg-muted transition-colors"
        >
          <HelpCircle className="w-5 h-5" />
        </Link>

        <ThemeToggle />

        <Link
          to="/perfil"
          title="Meu perfil"
          className="inline-flex items-center justify-center w-10 h-10 min-h-[44px] min-w-[44px] rounded-full bg-primary/10 text-primary font-bold text-sm hover:bg-primary/15 transition-colors"
        >
          {inicial || <UserCircle className="w-5 h-5" />}
        </Link>
      </div>

      {/* Desktop */}
      <div className="hidden md:flex h-14 px-8 items-center gap-4">
        {/* Menu recolhido: a marca assume o cabeçalho */}
        {recolhida && (
          <>
            <Link to="/" title="Reunião Diária" className="flex items-center shrink-0">
              <LogoBravo height={22} />
            </Link>
            <span className="h-6 w-px bg-border shrink-0" />
          </>
        )}

        <nav aria-label="Trilha de navegação" className="flex items-center gap-2 min-w-0">
          {!recolhida && (
            <>
              <Link to="/" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors">
                Harvest Track Go
              </Link>
              <span className="text-muted-foreground/40">/</span>
            </>
          )}
          <h1 className="font-heading text-lg font-bold tracking-tight text-foreground truncate">
            {titulo}
          </h1>
        </nav>

        <div className="flex items-center gap-2 ml-auto">
          <Link
            to="/ajuda"
            className="inline-flex items-center gap-2 h-10 px-3 rounded-xl border border-border bg-card text-sm font-medium text-foreground hover:bg-muted transition-colors"
            title="Central de Ajuda"
          >
            <HelpCircle className="w-4 h-4" />
            Ajuda
          </Link>

          <ThemeToggle />

          <Link
            to="/perfil"
            className="inline-flex items-center gap-2 h-10 pl-1 pr-3 rounded-xl border border-border bg-card hover:bg-muted transition-colors"
            title="Meu perfil"
          >
            {user?.photo_url ? (
              <img src={user.photo_url} alt={user.full_name || "Perfil"} className="w-8 h-8 rounded-full object-cover" />
            ) : (
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                {inicial || <UserCircle className="w-4 h-4" />}
              </span>
            )}
            <span className="min-w-0 text-left">
              <span className="block text-xs font-semibold text-foreground max-w-[140px] truncate leading-tight">
                {user?.full_name || "Perfil"}
              </span>
              <span className="block text-[10px] text-muted-foreground leading-tight">
                {rotuloPerfil(user)}
              </span>
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}