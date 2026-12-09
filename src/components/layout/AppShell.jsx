import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import MobileNav from "./MobileNav";
import AlertaSincronizacaoGithub from "./AlertaSincronizacaoGithub";
import NewRecordFAB from "./NewRecordFAB";
import { useAuth } from "@/lib/AuthContext";
import { isAdmin } from "@/lib/permissoes";

const CHAVE_RECOLHIDA = "bravo-sidebar-recolhida";

export default function AppShell() {
  const { user } = useAuth();
  const admin = isAdmin(user);
  const [recolhida, setRecolhida] = useState(
    () => typeof window !== "undefined" && window.localStorage.getItem(CHAVE_RECOLHIDA) === "1"
  );

  const alternarSidebar = () => {
    setRecolhida((atual) => {
      const proximo = !atual;
      window.localStorage.setItem(CHAVE_RECOLHIDA, proximo ? "1" : "0");
      return proximo;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <AlertaSincronizacaoGithub admin={admin} />

      <div className="md:flex md:min-h-screen">
        <Sidebar admin={admin} user={user} recolhida={recolhida} onToggle={alternarSidebar} />

        <div className="flex-1 min-w-0 flex flex-col">
          <TopBar admin={admin} user={user} recolhida={recolhida} />
          <main className="flex-1 pb-24 md:pb-10">
            <Outlet />
          </main>
        </div>
      </div>

      <MobileNav admin={admin} />
      <NewRecordFAB />
    </div>
  );
}