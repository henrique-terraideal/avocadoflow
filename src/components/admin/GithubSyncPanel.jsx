import React, { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, GitBranch, CheckCircle2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import {
  CONFIG_QUERY_KEY,
  carregarConfiguracaoSistema,
  salvarConfiguracaoSistema,
} from "@/lib/configuracaoSistema";

export default function GithubSyncPanel() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [repositorio, setRepositorio] = useState("");
  const [branch, setBranch] = useState("main");

  const { data: config, isLoading } = useQuery({
    queryKey: CONFIG_QUERY_KEY,
    queryFn: carregarConfiguracaoSistema,
  });

  useEffect(() => {
    if (!config) return;
    setRepositorio(config.github_repositorio || "");
    setBranch(config.github_branch || "main");
  }, [config]);

  const confirmar = useMutation({
    mutationFn: () =>
      salvarConfiguracaoSistema(config.id, {
        github_sincronizado: true,
        github_repositorio: repositorio.trim(),
        github_branch: branch.trim() || "main",
        github_verificado_em: new Date().toISOString(),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CONFIG_QUERY_KEY });
      toast({ title: "Sincronização confirmada!", description: "O aviso foi removido de todas as telas." });
    },
    onError: (erro) =>
      toast({ title: "Erro ao confirmar", description: erro.message, variant: "destructive" }),
  });

  const revogar = useMutation({
    mutationFn: () => salvarConfiguracaoSistema(config.id, { github_sincronizado: false }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CONFIG_QUERY_KEY });
      toast({ title: "Confirmação removida" });
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  const sincronizado = !!config?.github_sincronizado;

  return (
    <div className="space-y-4">
      <div
        className={`rounded-2xl border p-4 flex items-start gap-3 ${
          sincronizado
            ? "bg-success/10 border-success/40"
            : "bg-warning text-warning-foreground border-black/10"
        }`}
      >
        {sincronizado ? (
          <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
        ) : (
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
        )}
        <div className="min-w-0">
          <p className="text-sm font-bold">
            {sincronizado ? "Sincronização confirmada" : "Sincronização não confirmada"}
          </p>
          <p className={`text-xs mt-0.5 ${sincronizado ? "text-muted-foreground" : ""}`}>
            {sincronizado
              ? `Repositório ${config.github_repositorio || "—"} · branch ${config.github_branch || "main"}`
              : "Enquanto não confirmada, o alerta amarelo aparece para administradores em todas as telas."}
          </p>
          {sincronizado && config.github_verificado_em && (
            <p className="text-xs text-muted-foreground mt-1 tabular-nums">
              Verificado em{" "}
              {new Date(config.github_verificado_em).toLocaleString("pt-BR", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </p>
          )}
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          <GitBranch className="w-4 h-4 text-primary" />
          <p className="text-sm font-semibold">Repositório vinculado</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">
              Repositório
            </label>
            <Input
              value={repositorio}
              onChange={(e) => setRepositorio(e.target.value)}
              placeholder="organizacao/harvest-track-go"
              className="rounded-xl h-11"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">Branch</label>
            <Input
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              placeholder="main"
              className="rounded-xl h-11"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <Button
            className="rounded-xl h-11"
            disabled={confirmar.isPending}
            onClick={() => confirmar.mutate()}
          >
            {confirmar.isPending ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CheckCircle2 className="w-4 h-4" />
            )}
            Confirmar Sincronização Ativa com GitHub
          </Button>

          {sincronizado && (
            <Button
              variant="outline"
              className="rounded-xl h-11"
              disabled={revogar.isPending}
              onClick={() => revogar.mutate()}
            >
              Revogar confirmação
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}