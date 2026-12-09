import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Plus } from "lucide-react";

const HIDDEN_ON = ["/", "/registrar", "/recomendacoes"];

export default function NewRecordFAB() {
  const { pathname } = useLocation();
  if (HIDDEN_ON.includes(pathname)) return null;

  return (
    <Link
      to="/registrar"
      title="Novo registro"
      className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-40 flex items-center gap-2 h-12 md:h-14 px-4 md:px-5 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors"
    >
      <Plus className="w-5 h-5" />
      <span className="text-sm font-semibold">Novo</span>
    </Link>
  );
}