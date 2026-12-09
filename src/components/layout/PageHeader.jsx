import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

// Ações dentro do cabeçalho: legíveis sobre o verde no mobile e sobre o fundo claro no desktop
export const headerActionClass =
  "flex items-center gap-1.5 px-3 h-9 rounded-xl transition-colors text-sm font-medium bg-primary-foreground/10 hover:bg-primary-foreground/20 md:bg-muted md:text-foreground md:hover:bg-muted/60";

export default function PageHeader({
  title,
  subtitle,
  icon: Icon,
  actions,
  backTo,
  maxWidth = "md:max-w-[1400px]",
  className = "",
}) {
  return (
    <div
      className={`bg-primary text-primary-foreground px-4 md:px-8 py-4 rounded-b-3xl md:bg-transparent md:text-foreground md:rounded-none md:py-4 ${className}`}
    >
      <div className={`mx-auto w-full max-w-lg ${maxWidth} flex items-center justify-between gap-3`}>
        <div className="flex items-center gap-2 min-w-0">
          {backTo && (
            <Link
              to={backTo}
              className="p-2 rounded-xl hover:bg-primary-foreground/10 md:hover:bg-muted transition-colors shrink-0"
              title="Voltar"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
          )}
          {Icon && <Icon className="w-5 h-5 shrink-0" />}
          <div className="min-w-0 flex items-baseline gap-2 flex-wrap">
            <h1 className="text-lg md:text-xl font-bold tracking-tight truncate">{title}</h1>
            {subtitle && (
              <p className="text-primary-foreground/70 md:text-muted-foreground text-xs md:text-sm truncate">{subtitle}</p>
            )}
          </div>
        </div>
        {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
      </div>
    </div>
  );
}