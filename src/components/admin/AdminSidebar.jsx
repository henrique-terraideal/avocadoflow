import React from "react";
import { LayoutGrid } from "lucide-react";
import { ADMIN_GROUPS } from "./adminSections";

export default function AdminSidebar({ activeTab, onSelect }) {
  return (
    <aside className="hidden md:block md:sticky md:top-24">
      <button
        onClick={() => onSelect(null)}
        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold transition-colors text-left ${
          activeTab === null ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
        }`}
      >
        <LayoutGrid className="w-4 h-4 shrink-0" />
        Visão geral
      </button>

      {ADMIN_GROUPS.map((group) => (
        <div key={group.id} className="mt-5">
          <p className="px-3 mb-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground/70">
            {group.label}
          </p>
          <div className="space-y-0.5">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors text-left ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}