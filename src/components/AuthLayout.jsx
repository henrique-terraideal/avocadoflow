import React from "react";
import LogoBravo from "@/components/layout/LogoBravo";
import ThemeToggle from "@/components/layout/ThemeToggle";

export default function AuthLayout({ icon: Icon, title, subtitle, footer, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
          <LogoBravo height={38} showDivider={false} />
        </div>

        <div className="text-center mb-8">
          {Icon && (
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 mb-4">
              <Icon className="w-7 h-7 text-primary" aria-hidden="true" />
            </div>
          )}
          <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground">{title}</h1>
          {subtitle && <p className="text-muted-foreground mt-2">{subtitle}</p>}
        </div>

        <div className="bg-card rounded-2xl shadow-sm border border-border p-6 sm:p-8">
          {children}
        </div>

        {footer && <p className="text-center text-sm text-muted-foreground mt-6">{footer}</p>}

        <div className="flex items-center justify-center gap-3 mt-6">
          <ThemeToggle />
          <span className="text-xs text-muted-foreground">Alternar tema claro/escuro</span>
        </div>
      </div>
    </div>
  );
}