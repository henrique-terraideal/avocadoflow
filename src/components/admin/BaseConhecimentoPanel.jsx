import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { Loader2, Plus, Trash2, BookOpen, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { CATEGORIAS, CHANGELOG, VERSAO_APP } from "@/lib/base-conhecimento-dados";

const ARTIGO_VAZIO = { titulo: "", categoria: "Primeiros Passos", resumo: "", conteudo: "" };

export default function BaseConhecimentoPanel() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [form, setForm] = useState(ARTIGO_VAZIO);
  const [mostrarForm, setMostrarForm] = useState(false);

  const { data: artigos = [], isLoading } = useQuery({
    queryKey: ["artigos-conhecimento"],
    queryFn: () => base44.entities.BaseConhecimentoArtigo.list("-created_date", 200),
  });

  const { data: versoes = [] } = useQuery({
    queryKey: ["historico-versoes"],
    queryFn: () => base44.entities.HistoricoVersaoApp.list("-data", 50),
  });

  const criar = useMutation({
    mutationFn: (dados) =>
      base44.entities.BaseConhecimentoArtigo.create({
        ...dados,
        publicado: true,
        conteudo: dados.conteudo,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["artigos-conhecimento"] });
      setForm(ARTIGO_VAZIO);
      setMostrarForm(false);
      toast({ title: "Artigo publicado na Central de Ajuda!" });
    },
    onError: (erro) => toast({ title: "Erro ao salvar", description: erro.message, variant: "destructive" }),
  });

  const remover = useMutation({
    mutationFn: (id) => base44.entities.BaseConhecimentoArtigo.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["artigos-conhecimento"] });
      toast({ title: "Artigo removido" });
    },
  });

  const registrarVersao = useMutation({
    mutationFn: () =>
      base44.entities.HistoricoVersaoApp.create({
        versao: VERSAO_APP,
        data: new Date().toISOString().split("T")[0],
        titulo: "Padronização Bravo!",
        descricao: "Design system, AppShell, Configurações, Ajuda e perfis de acesso.",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["historico-versoes"] });
      toast({ title: "Versão registrada!" });
    },
  });

  const inputClass = "w-full h-11 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-2xl p-4">
        <div className="flex items-center justify-between gap-3 mb-1">
          <div className="flex items-center gap-2 min-w-0">
            <BookOpen className="w-4 h-4 text-primary shrink-0" />
            <p className="text-sm font-semibold truncate">Artigos adicionais</p>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="rounded-xl shrink-0"
            onClick={() => setMostrarForm((v) => !v)}
          >
            <Plus className="w-3.5 h-3.5" />
            Novo
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Os módulos oficiais ficam em <span className="font-medium">base-conhecimento-dados.js</span>.
          Aqui você publica artigos extras que aparecem na Central de Ajuda.
        </p>

        {mostrarForm && (
          <div className="mt-3 space-y-2">
            <Input
              value={form.titulo}
              onChange={(e) => setForm({ ...form, titulo: e.target.value })}
              placeholder="Título do artigo"
              className="rounded-xl h-11"
            />
            <select
              value={form.categoria}
              onChange={(e) => setForm({ ...form, categoria: e.target.value })}
              className={inputClass}
            >
              {CATEGORIAS.map((categoria) => (
                <option key={categoria.id} value={categoria.label}>
                  {categoria.label}
                </option>
              ))}
            </select>
            <Input
              value={form.resumo}
              onChange={(e) => setForm({ ...form, resumo: e.target.value })}
              placeholder="Resumo curto"
              className="rounded-xl h-11"
            />
            <textarea
              value={form.conteudo}
              onChange={(e) => setForm({ ...form, conteudo: e.target.value })}
              placeholder="Conteúdo do artigo"
              rows={4}
              className="w-full rounded-xl border border-input bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button
              className="rounded-xl h-11 w-full"
              disabled={!form.titulo.trim() || criar.isPending}
              onClick={() => criar.mutate(form)}
            >
              {criar.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              Publicar artigo
            </Button>
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-8">
          <Loader2 className="w-6 h-6 animate-spin text-primary" />
        </div>
      ) : artigos.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-6">
          Nenhum artigo adicional publicado.
        </p>
      ) : (
        <div className="space-y-2">
          {artigos.map((artigo) => (
            <div
              key={artigo.id}
              className="bg-card border border-border rounded-2xl px-4 py-3 flex items-start gap-3"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold truncate">{artigo.titulo}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {artigo.categoria} · {artigo.resumo || "sem resumo"}
                </p>
              </div>
              <button
                onClick={() => remover.mutate(artigo.id)}
                className="text-destructive hover:text-destructive/80 p-1.5 shrink-0"
                title="Remover artigo"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="bg-card border border-border rounded-2xl p-4">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-primary" />
            <p className="text-sm font-semibold">Histórico de versões</p>
          </div>
          <Button
            size="sm"
            variant="outline"
            className="rounded-xl"
            disabled={registrarVersao.isPending}
            onClick={() => registrarVersao.mutate()}
          >
            Registrar v{VERSAO_APP}
          </Button>
        </div>

        <div className="space-y-2">
          {CHANGELOG.map((item) => (
            <div key={item.versao} className="border border-border rounded-xl px-3 py-2">
              <p className="text-sm font-semibold tabular-nums">
                v{item.versao} · {item.titulo}
              </p>
              <p className="text-xs text-muted-foreground">
                {item.data.split("-").reverse().join("/")}
              </p>
            </div>
          ))}
          {versoes.map((item) => (
            <div key={item.id} className="border border-border rounded-xl px-3 py-2">
              <p className="text-sm font-semibold tabular-nums">
                v{item.versao} · {item.titulo || "Registro"}
              </p>
              <p className="text-xs text-muted-foreground">{item.descricao || ""}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}