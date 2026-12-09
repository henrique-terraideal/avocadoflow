import {
  ClipboardList,
  List,
  CalendarDays,
  CalendarRange,
  Leaf,
  UserCircle,
  HelpCircle,
  Settings,
} from "lucide-react";

// Destinos principais de operação
export const NAV_PRINCIPAL = [
  { to: "/", label: "Reunião Diária", icon: CalendarRange, adminOnly: true },
  { to: "/registrar", label: "Registrar", icon: ClipboardList },
  { to: "/registros", label: "Registros", icon: List },
  { to: "/planejamento", label: "Planejamento", icon: CalendarDays },
  { to: "/recomendacoes", label: "Recomendações", icon: Leaf, adminOnly: true },
];

export const NAV_SECUNDARIA = [
  { to: "/perfil", label: "Perfil", icon: UserCircle },
  { to: "/ajuda", label: "Ajuda", icon: HelpCircle },
  { to: "/configuracoes", label: "Configurações", icon: Settings, adminOnly: true },
];

export const TITULOS_ROTAS = {
  "/": "Reunião Diária",
  "/registrar": "Novo Registro",
  "/registros": "Registros",
  "/planejamento": "Planejamento",
  "/recomendacoes": "Recomendações Agronômicas",
  "/perfil": "Meu Perfil",
  "/ajuda": "Central de Ajuda",
  "/configuracoes": "Configurações",
};

export function filtrarPorPermissao(itens, admin) {
  return itens.filter((item) => !item.adminOnly || admin);
}

export function tituloDaRota(pathname) {
  if (TITULOS_ROTAS[pathname]) return TITULOS_ROTAS[pathname];
  const chave = Object.keys(TITULOS_ROTAS).find((rota) => rota !== "/" && pathname.startsWith(rota));
  return chave ? TITULOS_ROTAS[chave] : "Harvest Track Go";
}