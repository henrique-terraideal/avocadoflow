import React from "react";
import { useSearchParams } from "react-router-dom";
import { Settings } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import AdminSidebar from "@/components/admin/AdminSidebar";
import { ADMIN_SECTIONS } from "@/components/admin/adminSections";
import GeralPanel from "@/components/admin/GeralPanel";
import UsersPanel from "@/components/admin/UsersPanel";
import CadastrosBasePanel from "@/components/admin/CadastrosBasePanel";
import OperationTemplatePanel from "@/components/admin/OperationTemplatePanel";
import LegacyPeriodMigration from "@/components/admin/LegacyPeriodMigration";
import SheetsConfig from "@/components/admin/SheetsConfig";
import SheetCleanup from "@/components/admin/SheetCleanup";
import WhatsAppAgentPanel from "@/components/admin/WhatsAppAgentPanel";
import GithubSyncPanel from "@/components/admin/GithubSyncPanel";
import BaseConhecimentoPanel from "@/components/admin/BaseConhecimentoPanel";

function renderSecao(id) {
  switch (id) {
    case "geral":
      return <GeralPanel />;
    case "usuarios":
      return <UsersPanel />;
    case "cadastros":
      return <CadastrosBasePanel />;
    case "regras":
      return (
        <div className="space-y-5">
          <OperationTemplatePanel />
          <LegacyPeriodMigration />
        </div>
      );
    case "integracoes":
      return (
        <div className="space-y-5">
          <SheetsConfig />
          <SheetCleanup />
          <WhatsAppAgentPanel />
        </div>
      );
    case "github":
      return <GithubSyncPanel />;
    case "conhecimento":
      return <BaseConhecimentoPanel />;
    default:
      return <GeralPanel />;
  }
}

export default function Configuracoes() {
  const [params, setParams] = useSearchParams();
  const secaoId = params.get("secao") || "geral";
  const secao = ADMIN_SECTIONS.find((item) => item.id === secaoId) || ADMIN_SECTIONS[0];
  const Icone = secao.icon;

  const selecionar = (id) => setParams({ secao: id }, { replace: true });

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        icon={Settings}
        title="Configurações"
        subtitle="Padrão Bravo! · acesso restrito a administradores"
        maxWidth="md:max-w-[1400px]"
      />

      <div className="mx-auto w-full max-w-lg md:max-w-[1400px] px-4 md:px-8 py-4 md:py-6">
        <div className="md:grid md:grid-cols-[248px_minmax(0,1fr)] md:gap-8 md:items-start">
          <AdminSidebar activeTab={secao.id} onSelect={selecionar} />

          <main className="min-w-0">
            {/* Navegação em telas pequenas */}
            <div className="md:hidden flex gap-2 overflow-x-auto pb-2 mb-4 -mx-1 px-1">
              {ADMIN_SECTIONS.map((item) => {
                const Icon = item.icon;
                const ativo = item.id === secao.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => selecionar(item.id)}
                    className={`shrink-0 flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                      ativo
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card border-border text-muted-foreground"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-start gap-3 mb-4 md:mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Icone className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <h1 className="text-lg md:text-xl font-bold tracking-tight leading-tight">
                  {secao.label}
                </h1>
                <p className="text-sm text-muted-foreground">{secao.description}</p>
              </div>
            </div>

            {renderSecao(secao.id)}
          </main>
        </div>
      </div>
    </div>
  );
}