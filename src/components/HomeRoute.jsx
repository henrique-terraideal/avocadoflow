import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import { isAdmin } from "@/lib/permissoes";
import DailyMeeting from "@/pages/DailyMeeting";

// Reunião Diária é a tela inicial. Quem não é administrador começa em Registrar.
export default function HomeRoute() {
  const { user } = useAuth();
  return isAdmin(user) ? <DailyMeeting /> : <Navigate to="/registrar" replace />;
}