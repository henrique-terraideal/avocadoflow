// Base de Conhecimento viva do Harvest Track Go (Bravo!).
// REGRA OBRIGATÓRIA: todo módulo novo ou alterado deve atualizar este arquivo
// e a versão do app (VERSAO_APP + CHANGELOG).

export const VERSAO_APP = "1.1.0";
export const SAFRA_ATUAL = "2025/2026";

export const CATEGORIAS = [
  { id: "primeiros-passos", label: "Primeiros Passos" },
  { id: "recomendacoes", label: "Recomendações Agronômicas" },
  { id: "planejamento", label: "Planejamento" },
  { id: "campo", label: "Registro de Campo" },
  { id: "maquinas", label: "Máquinas e Horímetro" },
  { id: "integracoes", label: "Integrações e Agentes" },
  { id: "configuracoes", label: "Configurações e Perfis" },
];

export const ARTIGOS = [
  {
    id: "visao-geral",
    categoria: "primeiros-passos",
    titulo: "Visão geral e perfis de acesso",
    resumo: "Como o Harvest Track Go organiza planejamento, campo e gestão.",
    tags: "início, perfis, admin, gestor, operador, visualizador, login, mfa",
    conteudo: [
      "O Harvest Track Go conecta três frentes: as Recomendações Agronômicas (RAs), o Planejamento com etiquetas impressas e o Registro de Campo feito pelo operador.",
      "Perfis oficiais: Administrador (acesso total, incluindo Configurações), Gestor, Operador e Visualizador. Enquanto o ajuste fino de permissões não é aplicado, todos os perfis autenticados podem editar.",
      "O acesso usa login por e-mail e senha ou Google, com bloqueio automático para quem não foi convidado pela administração.",
      "O tema claro e escuro pode ser alternado pelo botão de sol/lua no cabeçalho, e a preferência fica salva no dispositivo.",
    ],
  },
  {
    id: "recomendacoes",
    categoria: "recomendacoes",
    titulo: "Recomendações Agronômicas (RAs) e importação",
    resumo: "Cadastro, importação de planilha, sincronização e edição em lote de RAs.",
    tags: "ra, recomendação, importar excel, produto, princípio ativo, alvo, dose, carência",
    conteudo: [
      "Cada RA tem código, data prevista, tipo, pomar, status, trator, implemento, volume de calda, regulagens, observações e condições climáticas ideais.",
      "Os produtos da RA vêm do cadastro de Produtos e guardam princípio ativo, alvo, unidade, modo de aplicação (área ou planta), dose, quantidade total e carência.",
      "Importação de planilha: aceita variações de cabeçalho (RA, DATA, TIPO, POMAR, STATUS, PRODUTO, APLICAÇÃO, DOSE, QUANT. TOTAL, OBS), converte datas e números em formato brasileiro e agrupa linhas pelo código da RA + pomar.",
      "O botão Sincronizar RAs atualiza princípio ativo, alvo e unidade a partir do catálogo nas RAs planejadas ou pendentes.",
      "A edição em lote aplica o mesmo valor em várias RAs selecionadas, e o cálculo de quantidade por tanque usa capacidade do implemento ÷ volume de calda por hectare.",
    ],
  },
  {
    id: "planejamento-etiquetas",
    categoria: "planejamento",
    titulo: "Planejamento e impressão de etiquetas",
    resumo: "Do planejamento diário à etiqueta com QR code e à ficha de aplicação em A4.",
    tags: "planejamento, etiqueta, qr code, imprimir, ficha, a4, reunião",
    conteudo: [
      "No Planejamento você escolhe data, operador, atividade, pomar e campos personalizados para criar uma etiqueta do dia.",
      "A etiqueta traz operador, atividade, pomar, dados da RA e QR code. O QR abre o registro já preenchido no celular do operador.",
      "Selecionando RAs na tela de Recomendações é possível gerar as fichas de aplicação em A4, com produtos, dose, quantidade por tanque, EPIs, lembretes, aviso crítico e campos de preenchimento manual.",
      "A Reunião Diária mostra a semana por operador e permite arrastar atividades entre dias, duplicar, editar e registrar a execução.",
    ],
  },
  {
    id: "registro-campo",
    categoria: "campo",
    titulo: "Registro de campo passo a passo",
    resumo: "Como registrar uma atividade, por período, com ou sem QR code.",
    tags: "registro, campo, período, manhã, tarde, noite, qr, pendente, observação",
    conteudo: [
      "1. Abra Registrar e escolha a atividade pendente ou leia o QR code da etiqueta.",
      "2. Confirme operador, atividade e pomar. Quando a atividade vem de uma RA, o pomar da RA prevalece.",
      "3. Selecione o período trabalhado (Manhã, Tarde ou Noite) e preencha os campos de registro.",
      "4. Em atividades com máquina, informe horímetro inicial e final. O campo inicial já vem preenchido com a última leitura da máquina.",
      "5. Escolha Encerrar atividade (remove dos pendentes) ou Continuar depois (registra o período e mantém pendente).",
      "Atividades não concluídas no dia são reprogramadas automaticamente para o dia seguinte, mantendo a data original para registro retroativo.",
    ],
  },
  {
    id: "maquinas-horimetro",
    categoria: "maquinas",
    titulo: "Controle de horímetro de máquinas",
    resumo: "Leituras inicial e final, validação e atualização automática do último horímetro.",
    tags: "horímetro, trator, máquina, implemento, horas, rpm, marcha",
    conteudo: [
      "O horímetro final nunca pode ser menor que o inicial; o aplicativo bloqueia o salvamento nesse caso.",
      "O campo inicial é preenchido automaticamente com o último horímetro final registrado para a máquina escolhida.",
      "As horas trabalhadas (Δ) são calculadas na hora e gravadas junto ao registro.",
      "Máquinas e implementos guardam capacidade de tanque, marcha de trabalho e RPM usados no cálculo por tanque e na ficha de aplicação.",
    ],
  },
  {
    id: "acao-rapida",
    categoria: "integracoes",
    titulo: "Agente de Ação Rápida e WhatsApp",
    resumo: "Como criar atividades rápidas e conectar o WhatsApp ao agente.",
    tags: "ação rápida, whatsapp, agente, urgente, etiqueta",
    conteudo: [
      "A Ação Rápida cria uma etiqueta imediata para uma atividade urgente, com data, operador, atividade, pomar e campos de planejamento.",
      "A operação usada na Ação Rápida é definida em Configurações, na seção Integrações e Agentes.",
      "O agente de WhatsApp responde pelo número conectado e registra as solicitações dentro do fluxo da Ação Rápida.",
    ],
  },
  {
    id: "google-sheets",
    categoria: "integracoes",
    titulo: "Sincronização com Google Sheets",
    resumo: "Como os registros de campo chegam à planilha e como limpar dados.",
    tags: "google sheets, planilha, sincronizar, registros, limpeza",
    conteudo: [
      "Cada registro de campo é enviado para a aba Registros, com uma linha por período trabalhado.",
      "A planilha usada é definida pelo ID salvo na configuração do sistema, na seção Integrações e Agentes.",
      "Sincronizar tudo reescreve a aba a partir dos registros do aplicativo; a limpeza remove linhas por data quando necessário.",
      "Nenhuma alteração de identidade visual mexe nos dados ou na estrutura da planilha.",
    ],
  },
  {
    id: "configuracoes-perfis",
    categoria: "configuracoes",
    titulo: "Configurações do sistema",
    resumo: "As sete seções administrativas e o que cada uma controla.",
    tags: "configurações, cadastros, usuários, permissões, github, conhecimento",
    conteudo: [
      "1. Geral: versão atual, safra ativa e parâmetros globais.",
      "2. Usuários e Permissões: convite de usuários e atribuição dos perfis admin, gestor, operador e visualizador.",
      "3. Cadastros Base: pomares, operadores, máquinas e implementos, produtos, operações e tipos de operação.",
      "4. Regras do Aplicativo: modelos de operação (campos personalizados) e migração de períodos.",
      "5. Integrações e Agentes: Google Sheets e agente de WhatsApp.",
      "6. Sincronização GitHub: confirmação de que o repositório está ativo e vinculado.",
      "7. Base de Conhecimento: gestão dos artigos exibidos na Central de Ajuda e do histórico de versões.",
    ],
  },
];

export const FAQ = [
  {
    pergunta: "O modo escuro vale para todas as telas?",
    resposta: "Sim. O tema é aplicado no aplicativo inteiro, incluindo modais, tabelas e a área de campo, e a preferência fica salva no dispositivo.",
  },
  {
    pergunta: "Preciso de internet para registrar em campo?",
    resposta: "O registro precisa de conexão para gravar no banco. Em áreas sem sinal, registre assim que o sinal voltar: a atividade permanece pendente até ser concluída.",
  },
  {
    pergunta: "Como reimprimir uma etiqueta?",
    resposta: "Abra Planejamento, localize a etiqueta na data correspondente, selecione e use a impressão. As etiquetas geradas por RA também ficam disponíveis no Planejamento.",
  },
  {
    pergunta: "Por que a quantidade por tanque aparece vazia?",
    resposta: "O cálculo exige capacidade de tanque no implemento, volume de calda por hectare na RA e dose no produto. Se faltar qualquer um dos três, o valor não é exibido.",
  },
  {
    pergunta: "Como concedo acesso a uma pessoa nova?",
    resposta: "Um administrador convida o e-mail em Configurações, seção Usuários e Permissões, e define o perfil de acesso. Sem convite, o login é bloqueado.",
  },
  {
    pergunta: "A padronização visual alterou meus dados?",
    resposta: "Não. Entidades, registros, RAs, etiquetas, workflows e integrações permanecem intactos; apenas a camada visual e a navegação foram atualizadas.",
  },
];

export const CHANGELOG = [
  {
    versao: "1.1.0",
    data: "2026-12-09",
    titulo: "Padronização Bravo!",
    itens: [
      "Design system Bravo! com Fraunces nos títulos e Figtree na interface.",
      "Modo claro e escuro em todas as telas, com a paleta oficial.",
      "Assinatura Bravo! | Harvest Track no cabeçalho e nas telas de acesso.",
      "Layout único AppShell: barra lateral no desktop e barra inferior no campo.",
      "Configurações reorganizadas em sete seções oficiais.",
      "Perfis de acesso admin, gestor, operador e visualizador.",
      "Central de Ajuda com busca, categorias e histórico de versões.",
      "Alerta de sincronização com o GitHub para administradores.",
    ],
  },
  {
    versao: "1.0.0",
    data: "2025-09-01",
    titulo: "Operação completa",
    itens: [
      "Recomendações Agronômicas com importação de planilha.",
      "Planejamento, etiquetas com QR code e fichas de aplicação em A4.",
      "Reunião Diária com arrastar e soltar.",
      "Registro de campo por período e controle de horímetro.",
      "Ação Rápida com agente de WhatsApp.",
      "Sincronização de registros com Google Sheets.",
    ],
  },
];

export function normalizarTexto(valor) {
  return String(valor || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function buscarNaBase(termo) {
  const busca = normalizarTexto(termo).trim();
  if (!busca) return ARTIGOS;
  return ARTIGOS.filter((artigo) => {
    const alvo = normalizarTexto(
      [artigo.titulo, artigo.resumo, artigo.tags, artigo.conteudo.join(" ")].join(" ")
    );
    return alvo.includes(busca);
  });
}