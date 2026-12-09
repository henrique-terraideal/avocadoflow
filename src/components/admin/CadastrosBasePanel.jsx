import React, { useState } from "react";
import OrchardsPanel from "./OrchardsPanel";
import OperatorsPanel from "./OperatorsPanel";
import MachineryPanel from "./MachineryPanel";
import ProductsPanel from "./ProductsPanel";
import OperationsPanel from "./OperationsPanel";
import TiposOperacaoPanel from "./TiposOperacaoPanel";

const ABAS = [
  { id: "pomares", label: "Pomares", Painel: OrchardsPanel },
  { id: "operadores", label: "Operadores", Painel: OperatorsPanel },
  { id: "maquinas", label: "Máquinas e Implementos", Painel: MachineryPanel },
  { id: "produtos", label: "Produtos", Painel: ProductsPanel },
  { id: "operacoes", label: "Operações", Painel: OperationsPanel },
  { id: "tipos", label: "Tipos de Operação", Painel: TiposOperacaoPanel },
];

export default function CadastrosBasePanel() {
  const [aba, setAba] = useState("pomares");
  const ativa = ABAS.find((item) => item.id === aba);
  const Painel = ativa?.Painel;

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {ABAS.map((item) => (
          <button
            key={item.id}
            onClick={() => setAba(item.id)}
            className={`shrink-0 h-9 px-3 rounded-xl text-xs font-semibold border transition-colors ${
              aba === item.id
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {Painel ? <Painel /> : null}
    </div>
  );
}