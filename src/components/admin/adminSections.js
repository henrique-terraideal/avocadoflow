import {
  Users,
  ListChecks,
  UserCog,
  TreePine,
  Layers,
  MessageCircle,
  Tractor,
  FlaskConical,
  HardHat,
  Settings2,
  History,
} from "lucide-react";

export const ADMIN_GROUPS = [
  {
    id: "cadastros",
    label: "Cadastros",
    description: "Produtos, pomares, máquinas e operações",
    items: [
      {
        id: "products",
        label: "Produtos",
        icon: FlaskConical,
        description: "Produtos, princípios ativos e alvos",
      },
      {
        id: "orchards",
        label: "Pomares",
        icon: TreePine,
        description: "Pomares cadastrados e áreas",
      },
      {
        id: "machinery",
        label: "Máquinas e Implementos",
        icon: Tractor,
        description: "Tratores, implementos e especificações",
      },
      {
        id: "operations",
        label: "Operações",
        icon: ListChecks,
        description: "Operações disponíveis no campo",
      },
      {
        id: "tipos-operacao",
        label: "Tipos de Operação",
        icon: HardHat,
        description: "EPIs, lembretes e avisos críticos",
      },
    ],
  },
  {
    id: "pessoas",
    label: "Pessoas",
    description: "Usuários e operadores de campo",
    items: [
      {
        id: "users",
        label: "Usuários",
        icon: UserCog,
        description: "Controle de acesso e permissões",
      },
      {
        id: "operators",
        label: "Operadores",
        icon: Users,
        description: "Operadores de campo e fotos",
      },
    ],
  },
  {
    id: "sistema",
    label: "Operações e Sistema",
    description: "Templates, planilhas, migração e WhatsApp",
    items: [
      {
        id: "templates",
        label: "Templates de Operação",
        icon: Layers,
        description: "Campos customizados por operação",
      },
      {
        id: "sheets",
        label: "Planilha Google",
        icon: Settings2,
        description: "Integração e limpeza de dados",
      },
      {
        id: "migration",
        label: "Migração de Dados",
        icon: History,
        description: "Padronização de registros antigos",
      },
      {
        id: "whatsapp",
        label: "WhatsApp Agente",
        icon: MessageCircle,
        description: "Conexão do WhatsApp para Ação Rápida",
      },
    ],
  },
];

export const ADMIN_ITEMS = ADMIN_GROUPS.flatMap((group) => group.items);