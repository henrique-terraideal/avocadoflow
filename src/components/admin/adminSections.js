import {
  Settings,
  Users,
  Database,
  Sliders,
  Plug,
  GitBranch,
  BookOpen,
} from "lucide-react";

// As 7 seções oficiais de Configurações (Manual Bravo!)
export const ADMIN_SECTIONS = [
  {
    id: "geral",
    label: "Geral",
    icon: Settings,
    description: "Visão geral, versão atual, safra ativa e parâmetros globais",
  },
  {
    id: "usuarios",
    label: "Usuários e Permissões",
    icon: Users,
    description: "Convites e os quatro perfis de acesso",
  },
  {
    id: "cadastros",
    label: "Cadastros Base",
    icon: Database,
    description: "Pomares, operadores, máquinas, produtos, operações e tipos",
  },
  {
    id: "regras",
    label: "Regras do Aplicativo",
    icon: Sliders,
    description: "Modelos de operação e migração de períodos",
  },
  {
    id: "integracoes",
    label: "Integrações e Agentes",
    icon: Plug,
    description: "Google Sheets e agente de WhatsApp",
  },
  {
    id: "github",
    label: "Sincronização GitHub",
    icon: GitBranch,
    description: "Confirmação do repositório ativo",
  },
  {
    id: "conhecimento",
    label: "Base de Conhecimento",
    icon: BookOpen,
    description: "Artigos da Central de Ajuda e histórico de versões",
  },
];

// Compatibilidade com telas antigas que usavam grupos
export const ADMIN_GROUPS = [
  {
    id: "configuracoes",
    label: "Configurações",
    description: "Seções administrativas do sistema",
    items: ADMIN_SECTIONS,
  },
];

export const ADMIN_ITEMS = ADMIN_SECTIONS;