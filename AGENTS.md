# AGENTS.md — Regras oficiais Bravo! (Harvest Track Go)

Este arquivo é a fonte de verdade para qualquer pessoa ou agente de IA que evoluir este aplicativo.

## 1. Identidade e Design System
- Use sempre `<LogoBravo />` (`src/components/layout/LogoBravo.jsx`) como assinatura `Bravo! | Harvest Track`. Nunca escreva o nome da marca à mão em cabeçalhos.
- O vetor oficial vive em `BRAVO_LOGO_PATH`. Não redesenhe, não distorça e não altere as proporções do logo.
- Logotipo exclusivamente em tons de verde: `#283800` no Light Mode e `#7FAE3B` no Dark Mode (token `brand`).
- Tipografia: **Fraunces** (600/700) em títulos `H1`; **Figtree** (400/500/600/700) em todo o restante.
- Valores operacionais (horímetros, doses, áreas, contagens) usam `tabular-nums`.
- Paleta oficial em `src/index.css` (`:root` e `.dark`) e mapeada em `tailwind.config.js`. Nunca use cores fixas em JSX: use tokens (`bg-primary`, `text-brand`, `bg-warning`…).
- Todo componente novo deve funcionar em Light e Dark Mode, sem exceção.

## 2. Layout único
- Existe um único shell: `src/components/layout/AppShell.jsx` (Sidebar + header no desktop, TopBar + BottomNav + menu Mais no mobile).
- Não crie barras de navegação paralelas nem duplique menus por página.
- Preserve os botões flutuantes (`NewRecordFAB`, `QuickActionFAB`) acima da navegação inferior, com área de toque mínima de 44px.
- Campos numéricos de campo usam `inputMode="decimal"`.

## 3. Segurança e RBAC
- Perfis oficiais em `User.perfil_acesso`: `admin`, `gestor`, `operador`, `visualizador`.
- `role === "admin"` continua valendo como administrador (compatibilidade retroativa). Use `isAdmin(user)` de `src/lib/permissoes.js`.
- Áreas administrativas (`/configuracoes`, `/reuniao`) passam por `AdminGuard`.
- Nunca implemente autenticação, senhas ou sessões por conta própria: use o SDK Base44.
- Nunca exponha segredos no frontend.

## 4. Português (PT-BR)
- Toda a interface, rótulos, mensagens, menus e textos de ajuda em Português do Brasil.
- Datas sempre em `DD/MM/YYYY`. Números com vírgula decimal.

## 5. Dados e integrações (regra de ouro)
- **Não exclua, renomeie destrutivamente ou migre** entidades em produção: `Orchard`, `FieldRecord`, `AgronomicRecommendation`, `RecommendationProduct`, `PlanningLabel`, `Machine`, `Implement`, `Operator`, `Product`, `AppConfig`, `Operation`, `OperationTemplate`, `CustomField`, `TipoOperacao`.
- Mudanças de dados só com autorização explícita e backup prévio.
- Não altere `syncToSheets`, `syncAllToSheets`, `createLabelsFromRAs`, `importRecommendations`, `syncRAData` nem workflows sem testar a sincronização.
- Novas entidades usam nomenclatura PT-BR em PascalCase/snake_case (`ConfiguracaoSistema`, `BaseConhecimentoArtigo`, `HistoricoVersaoApp`).

## 6. GitHub Sync
- `src/lib/github-sync-status.json` e `ConfiguracaoSistema.github_*` controlam o alerta amarelo exibido apenas para administradores.
- O banner só desaparece quando um administrador confirma a sincronização em Configurações → Sincronização GitHub.

## 7. Regra bloqueante de documentação
Toda evolução futura **deve**, no mesmo trabalho:
1. Atualizar `src/lib/base-conhecimento-dados.js` (artigos, FAQ e `CHANGELOG`).
2. Incrementar `VERSAO_APP` e registrar a entrada correspondente no `CHANGELOG`.
3. Registrar a versão em `HistoricoVersaoApp` quando a mudança for entregue em produção.

Sem esses três passos, a entrega é considerada incompleta.
