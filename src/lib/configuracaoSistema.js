import { base44 } from "@/api/base44Client";
import { VERSAO_APP, SAFRA_ATUAL } from "@/lib/base-conhecimento-dados";

export const CONFIG_QUERY_KEY = ["configuracao-sistema"];

// Configuração única do sistema (singleton). Cria o registro na primeira leitura.
export async function carregarConfiguracaoSistema() {
  const lista = await base44.entities.ConfiguracaoSistema.list("-created_date", 1);
  if (lista && lista.length > 0) return lista[0];

  return base44.entities.ConfiguracaoSistema.create({
    safra_ativa: SAFRA_ATUAL,
    versao_app: VERSAO_APP,
    github_sincronizado: false,
    github_repositorio: "",
    github_branch: "main",
  });
}

export async function salvarConfiguracaoSistema(id, dados) {
  return base44.entities.ConfiguracaoSistema.update(id, dados);
}