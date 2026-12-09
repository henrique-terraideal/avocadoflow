// Perfis de acesso oficiais Bravo!
// admin | gestor | operador | visualizador
// Compatibilidade: quem já tem role === "admin" continua admin.

export const PERFIS_ACESSO = [
  { value: "admin", label: "Administrador", descricao: "Acesso total, incluindo Configurações" },
  { value: "gestor", label: "Gestor", descricao: "Edita planejamento, cadastros e registros" },
  { value: "operador", label: "Operador", descricao: "Registra atividades em campo" },
  { value: "visualizador", label: "Visualizador", descricao: "Consulta dados e relatórios" },
];

export function perfilDeAcesso(user) {
  if (!user) return null;
  if (user.role === "admin") return "admin";
  return user.perfil_acesso || "operador";
}

export function isAdmin(user) {
  return perfilDeAcesso(user) === "admin";
}

// Todos os perfis estão como editores por enquanto (ajuste fino virá depois).
export function podeEditar(user) {
  return !!user;
}

export function rotuloPerfil(user) {
  const perfil = perfilDeAcesso(user);
  return PERFIS_ACESSO.find((p) => p.value === perfil)?.label || "—";
}