import React from "react";
import { ADMIN_SECTIONS } from "./adminSections";

export default function AdminSidebar({ activeTab, onSelect }) {
  return (
    <aside className="hidden md:block md:sticky md:top-20">
      <div className="space-y-0.5">
        {ADMIN_SECTIONS.map((section) => {
          const Icon = section.icon;
          const isActive = activeTab === section.id;
          return (
            <button
              key={section.id}
              onClick={() => onSelect(section.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{section.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}