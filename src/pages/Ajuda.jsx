import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { HelpCircle, Search, ChevronDown, History, BookOpen, MessageCircleQuestion } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { ARTIGOS, CATEGORIAS, CHANGELOG, FAQ, VERSAO_APP, normalizarTexto } from "@/lib/base-conhecimento-dados";

const ABAS = [
  { id: "modulos", label: "Módulos", icon: BookOpen },
  { id: "faq", label: "Perguntas", icon: MessageCircleQuestion },
  { id: "changelog", label: "Versões", icon: History },
];

export default function Ajuda() {
  const [aba, setAba] = useState("modulos");
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [aberto, setAberto] = useState(null);

  const { data: extras = [] } = useQuery({
    queryKey: ["artigos-conhecimento-publicos"],
    queryFn: () => base44.entities.BaseConhecimentoArtigo.filter({ publicado: true }, "-created_date", 100),
  });

  const todosArtigos = useMemo(() => {
    const adicionais = (extras || []).map((artigo) => ({
      id: artigo.id,
      categoriaLabel: artigo.categoria,
      titulo: artigo.titulo,
      resumo: artigo.resumo || "",
      tags: artigo.tags || "",
      conteudo: String(artigo.conteudo || "").split("\n").filter(Boolean),
    }));
    const base = ARTIGOS.map((artigo) => ({
      ...artigo,
      categoriaLabel: CATEGORIAS.find((c) => c.id === artigo.categoria)?.label || artigo.categoria,
    }));
    return [...base, ...adicionais];
  }, [extras]);

  const resultados = useMemo(() => {
    const termo = normalizarTexto(busca).trim();
    let lista = termo
      ? todosArtigos.filter((artigo) =>
          normalizarTexto([artigo.titulo, artigo.resumo, artigo.tags, artigo.conteudo.join(" ")].join(" ")).includes(termo)
        )
      : todosArtigos;

    if (categoria !== "todas") {
      lista = lista.filter((artigo) => artigo.categoriaLabel === categoria);
    }
    return lista;
  }, [busca, categoria, todosArtigos]);

  const faqFiltrada = useMemo(() => {
    const termo = normalizarTexto(busca).trim();
    if (!termo) return FAQ;
    return FAQ.filter((item) => normalizarTexto(`${item.pergunta} ${item.resposta}`).includes(termo));
  }, [busca]);

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        icon={HelpCircle}
        title="Central de Ajuda"
        subtitle={`Harvest Track Go · versão ${VERSAO_APP}`}
        maxWidth="md:max-w-[1100px]"
      />

      <div className="mx-auto w-full max-w-lg md:max-w-[1100px] px-4 md:px-8 py-4 md:py-6 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar módulos, etiquetas, horímetro, planilha..."
            className="w-full h-12 rounded-xl border border-input bg-card pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="flex gap-1.5">
          {ABAS.map((item) => {
            const Icon = item.icon;
            const ativo = aba === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setAba(item.id)}
                className={`flex-1 flex items-center justify-center gap-1.5 h-10 rounded-xl text-xs font-semibold border transition-colors ${
                  ativo
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border text-muted-foreground"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {aba === "modulos" && (
          <>
            <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
              <button
                onClick={() => setCategoria("todas")}
                className={`shrink-0 h-9 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                  categoria === "todas"
                    ? "bg-brand text-brand-foreground border-brand"
                    : "bg-card border-border text-muted-foreground"
                }`}
              >
                Todas
              </button>
              {CATEGORIAS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCategoria(item.label)}
                  className={`shrink-0 h-9 px-3 rounded-xl text-xs font-semibold border transition-colors ${
                    categoria === item.label
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {resultados.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-10">
                Nenhum módulo encontrado para "{busca}".
              </p>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {resultados.map((artigo) => {
                  const expandido = aberto === artigo.id;
                  return (
                    <div key={artigo.id} className="bg-card border border-border rounded-2xl overflow-hidden">
                      <button
                        onClick={() => setAberto(expandido ? null : artigo.id)}
                        className="w-full text-left px-4 py-3.5 flex items-start gap-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                            {artigo.categoriaLabel}
                          </p>
                          <p className="text-sm font-semibold leading-snug mt-0.5">{artigo.titulo}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{artigo.resumo}</p>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-muted-foreground shrink-0 mt-1 transition-transform ${
                            expandido ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {expandido && (
                        <div className="px-4 pb-4 space-y-2 border-t border-border pt-3">
                          {artigo.conteudo.map((paragrafo, indice) => (
                            <p key={indice} className="text-sm text-foreground/90 leading-relaxed">
                              {paragrafo}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {aba === "faq" && (
          <div className="space-y-2">
            {faqFiltrada.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-10">
                Nenhuma pergunta encontrada.
              </p>
            ) : (
              faqFiltrada.map((item) => {
                const chave = item.pergunta;
                const expandido = aberto === chave;
                return (
                  <div key={chave} className="bg-card border border-border rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setAberto(expandido ? null : chave)}
                      className="w-full text-left px-4 py-3.5 flex items-center gap-3"
                    >
                      <span className="text-sm font-semibold flex-1">{item.pergunta}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${
                          expandido ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {expandido && (
                      <p className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">
                        {item.resposta}
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {aba === "changelog" && (
          <div className="space-y-3">
            {CHANGELOG.map((versao) => (
              <div key={versao.versao} className="bg-card border border-border rounded-2xl p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-heading text-base font-bold tabular-nums">v{versao.versao}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {versao.data.split("-").reverse().join("/")}
                  </p>
                </div>
                <p className="text-sm font-semibold text-primary mt-0.5">{versao.titulo}</p>
                <ul className="mt-2 space-y-1.5">
                  {versao.itens.map((item) => (
                    <li key={item} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-primary shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}