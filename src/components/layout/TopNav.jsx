import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { List, CalendarRange, Leaf, Settings, Plus, UserCircle } from "lucide-react";

const TABS = [
  { to: "/registros", label: "Registros", icon: List },
  { to: "/reuniao", label: "Reunião", icon: CalendarRange, adminOnly: true },
  { to: "/recomendacoes", label: "RAs", icon: Leaf, adminOnly: true },
  { to: "/admin", label: "Admin", icon: Settings, adminOnly: true },
];

export default function TopNav() {
  const location = useLocation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const isAdmin = user?.role === "admin";
  const tabs = TABS.filter((tab) => !tab.adminOnly || isAdmin);
  const initial = user?.full_name?.[0]?.toUpperCase();

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-lg border-b border-border">
      <div className="mx-auto w-full max-w-lg md:max-w-[1400px] px-4 md:px-8 h-14 md:h-16 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="w-8 h-8 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
            <Leaf className="w-4 h-4" />
          </span>
          <span className="font-bold tracking-tight text-base md:text-lg">BRAVO!</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1 flex-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = location.pathname === tab.to;
            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={`flex items-center gap-2 h-9 px-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 ml-auto md:ml-0">
          <Link
            to="/"
            className="flex items-center gap-1.5 h-9 px-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
            title="Novo registro"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Novo</span>
          </Link>

          <Link
            to="/perfil"
            className={`flex items-center gap-2 h-9 pl-1 pr-1 md:pr-3 rounded-xl transition-colors ${
              location.pathname === "/perfil" ? "bg-primary/10" : "hover:bg-muted"
            }`}
            title="Meu perfil"
          >
            {user?.photo_url ? (
              <img src={user.photo_url} alt={user.full_name} className="w-7 h-7 rounded-full object-cover" />
            ) : initial ? (
              <span className="w-7 h-7 rounded-full bg-primary/15 text-primary flex items-center justify-center text-xs font-bold">
                {initial}
              </span>
            ) : (
              <span className="w-7 h-7 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                <UserCircle className="w-4 h-4" />
              </span>
            )}
            <span className="hidden md:inline text-sm font-medium text-foreground max-w-[140px] truncate">
              {user?.full_name || "Perfil"}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}