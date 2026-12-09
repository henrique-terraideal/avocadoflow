import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminOverview from "@/components/admin/AdminOverview";
import { ADMIN_ITEMS } from "@/components/admin/adminSections";
import OperatorsPanel from "@/components/admin/OperatorsPanel";
import OperationsPanel from "@/components/admin/OperationsPanel";
import SheetsConfig from "@/components/admin/SheetsConfig";
import SheetCleanup from "@/components/admin/SheetCleanup";
import LegacyPeriodMigration from "@/components/admin/LegacyPeriodMigration";
import UsersPanel from "@/components/admin/UsersPanel";
import OrchardsPanel from "@/components/admin/OrchardsPanel";
import OperationTemplatePanel from "@/components/admin/OperationTemplatePanel";
import MachineryPanel from "@/components/admin/MachineryPanel";
import WhatsAppAgentPanel from "@/components/admin/WhatsAppAgentPanel";
import ProductsPanel from "@/components/admin/ProductsPanel";
import TiposOperacaoPanel from "@/components/admin/TiposOperacaoPanel";
import BottomNav from "@/components/field/BottomNav";
import QuickActionFAB from "@/components/QuickActionFAB";

function renderPanel(tabId) {
  switch (tabId) {
    case "products":
      return <ProductsPanel />;
    case "orchards":
      return <OrchardsPanel />;
    case "machinery":
      return <MachineryPanel />;
    case "operations":
      return <OperationsPanel />;
    case "tipos-operacao":
      return <TiposOperacaoPanel />;
    case "users":
      return <UsersPanel />;
    case "operators":
      return <OperatorsPanel />;
    case "templates":
      return <OperationTemplatePanel />;
    case "sheets":
      return (
        <div className="space-y-4">
          <SheetsConfig />
          <SheetCleanup />
        </div>
      );
    case "migration":
      return <LegacyPeriodMigration />;
    case "whatsapp":
      return <WhatsAppAgentPanel />;
    default:
      return null;
  }
}

export default function Admin() {
  const [activeTab, setActiveTab] = useState(null);
  const active = ADMIN_ITEMS.find((item) => item.id === activeTab);
  const ActiveIcon = active?.icon;

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-10">
      <div className="mx-auto w-full max-w-lg md:max-w-[1400px] px-4 md:px-8 py-4 md:py-8">
        <div className="md:grid md:grid-cols-[240px_minmax(0,1fr)] md:gap-10 md:items-start">
          <AdminSidebar activeTab={activeTab} onSelect={setActiveTab} />

          <main className="min-w-0">
            {active ? (
              <>
                <button
                  onClick={() => setActiveTab(null)}
                  className="md:hidden flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground mb-4"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Administração
                </button>

                <div className="flex items-start gap-3 mb-5 md:mb-6">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    {ActiveIcon && <ActiveIcon className="w-5 h-5 text-primary" />}
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-lg md:text-2xl font-bold tracking-tight leading-tight">{active.label}</h1>
                    <p className="text-sm text-muted-foreground">{active.description}</p>
                  </div>
                </div>

                {renderPanel(activeTab)}
              </>
            ) : (
              <>
                <div className="mb-5 md:mb-8">
                  <h1 className="text-xl md:text-2xl font-bold tracking-tight">Administração</h1>
                  <p className="text-sm text-muted-foreground">Cadastros, pessoas e configurações do sistema</p>
                </div>
                <AdminOverview onSelect={setActiveTab} />
              </>
            )}
          </main>
        </div>
      </div>

      <QuickActionFAB />
      <BottomNav />
    </div>
  );
}