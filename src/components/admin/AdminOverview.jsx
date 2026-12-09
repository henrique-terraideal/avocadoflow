import React from "react";
import { ChevronRight } from "lucide-react";
import { ADMIN_GROUPS } from "./adminSections";

export default function AdminOverview({ onSelect }) {
  return (
    <div className="space-y-7">
      {ADMIN_GROUPS.map((group) => (
        <section key={group.id}>
          <div className="mb-3">
            <h2 className="text-sm font-bold uppercase tracking-wide text-muted-foreground">{group.label}</h2>
            <p className="text-xs text-muted-foreground/70">{group.description}</p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {group.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.id)}
                  className="group w-full bg-card border border-border rounded-2xl px-4 py-4 flex items-center gap-3 hover:border-primary/40 hover:shadow-md transition-all text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm leading-tight">{item.label}</p>
                    <p className="text-xs text-muted-foreground leading-tight mt-0.5">{item.description}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground/50 group-hover:text-primary transition-colors shrink-0" />
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}