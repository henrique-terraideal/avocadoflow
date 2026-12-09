import React, { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";
import { ShieldX } from "lucide-react";
import { isAdmin } from "@/lib/permissoes";

export default function AdminRoute({ children }) {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => setUser(null));
  }, []);

  if (user === undefined) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAdmin(user)) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center">
        <ShieldX className="w-16 h-16 text-muted-foreground mb-4" />
        <h2 className="font-heading text-xl font-bold mb-2">Acesso restrito</h2>
        <p className="text-muted-foreground">Apenas administradores podem acessar esta área.</p>
      </div>
    );
  }

  return children;
}