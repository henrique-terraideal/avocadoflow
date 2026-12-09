import React, { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Save, GitBranch, Leaf, ShieldCheck, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import {
  CONFIG_QUERY_KEY,
  carregarConfiguracaoSistema,
  salvarConfiguracaoSistema,
} from "@/lib/configuracaoSistema";
import { VERSAO_APP } from "@/lib/base-conhecimento-dados";
import { PERFIS_ACESSO } from "@/lib/permissoes";

export default function GeralPanel() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [safra, setSafra] = useState("");

  const { data: config, isLoading } = useQuery({
    queryKey: CONFIG_QUERY_KEY,
    queryFn: carregarConfiguracaoSistema,
  });

  useEffect(() => {
    if (config?.safra_ativa) setSafra(config.safra_ativa);
  }, [config]);

  const mutation = useMutation({
    mutationFn: (dados) => salvarConfiguracaoSistema(config.id, dados),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CONFIG_QUERY_KEY });
      toast({ title: "Parâmetros salvos!" });
    },
    onError: (erro) => toast({ title: "Erro ao salvar", description: erro.message, variant: "destructive" }),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  const cards = [
    { icone: Leaf, label: "Versão atual", valor: `v${config?.versao_app || VERSAO_APP}` },
    { icone: CalendarDays, label: "Safra ativa", valor: config?.safra_ativa || "—" },
    {
      icone: GitBranch,
      label: "GitHub",
      valor: config?.github_sincronizado ? "Sincronizado" : "Não confirmado",
    },
    { icone: ShieldCheck, label: "Perfis", valor: `${PERFIS_ACESSO.length} oficiais` },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icone;
          return (
            <div key={card.label} className="bg-card border border-border rounded-2xl p-4">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <Icon className="w-4 h-4 text-primary" />
              </div>
              <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                {card.label}
              </p>
              <p className="text-sm font-bold text-foreground tabular-nums mt-0.5">{card.valor}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
        <div>
          <h2 className="font-heading text-base font-bold">Parâmetros globais</h2>
          <p className="text-xs text-muted-foreground">
            Versão em uso: <span className="font-semibold tabular-nums">v{VERSAO_APP}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1">
            <label className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1.5">
              <CalendarDays className="w-3.5 h-3.5" />
              Safra ativa
            </label>
            <Input
              value={safra}
              onChange={(e) => setSafra(e.target.value)}
              placeholder="2025/2026"
              className="rounded-xl h-11"
            />
          </div>
          <Button
            className="rounded-xl h-11"
            disabled={mutation.isPending || !safra.trim()}
            onClick={() => mutation.mutate({ safra_ativa: safra.trim(), versao_app: VERSAO_APP })}
          >
            {mutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Salvar
          </Button>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Leaf className="w-4 h-4 text-primary" />
          <p className="text-sm font-semibold">Sobre o Harvest Track Go</p>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Plataforma de operações de campo da Bravo! (Brazilian Avocado). Reúne recomendações
          agronômicas, planejamento com etiquetas, reunião diária, registro em campo e
          sincronização com Google Sheets.
        </p>
        <p className="text-xs text-muted-foreground mt-2 tabular-nums">
          Versão {config?.versao_app || VERSAO_APP}
        </p>
      </div>
    </div>
  );
}