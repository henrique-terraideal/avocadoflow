import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { GitBranch } from "lucide-react";
import { CONFIG_QUERY_KEY, carregarConfiguracaoSistema } from "@/lib/configuracaoSistema";

// Alerta amarelo Bravo! — visível apenas para administradores
// enquanto a sincronização com o GitHub não estiver confirmada.
export default function AlertaSincronizacaoGithub({ admin }) {
  const { data: config } = useQuery({
    queryKey: CONFIG_QUERY_KEY,
    queryFn: carregarConfiguracaoSistema,
    enabled: !!admin,
    staleTime: 30000,
  });

  if (!admin || !config || config.github_sincronizado) return null;

  return (
    <Link
      to="/configuracoes?secao=github"
      className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-warning text-warning-foreground border-b border-black/10 hover:brightness-95 transition-all"
    >
      <GitBranch className="w-4 h-4 shrink-0" />
      <span className="flex-1 min-w-0 truncate">
        Sincronização com o GitHub ainda não confirmada
      </span>
      <span className="text-xs font-bold underline underline-offset-2 shrink-0">Confirmar</span>
    </Link>
  );
}