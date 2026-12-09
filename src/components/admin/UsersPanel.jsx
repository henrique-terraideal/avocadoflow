import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, ShieldCheck, User, Link2, UserPlus } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PERFIS_ACESSO, perfilDeAcesso } from "@/lib/permissoes";

export default function UsersPanel() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [perfilConvite, setPerfilConvite] = useState("operador");

  const { data: users = [], isLoading: loadingUsers } = useQuery({
    queryKey: ["users-admin"],
    queryFn: async () => {
      const res = await base44.functions.invoke("listUsers", {});
      return res.data.users || [];
    },
  });

  const { data: operators = [], isLoading: loadingOperators } = useQuery({
    queryKey: ["operators"],
    queryFn: () => base44.entities.Operator.filter({ active: true }),
  });

  const updateMutation = useMutation({
    mutationFn: ({ userId, data }) => base44.entities.User.update(userId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users-admin"] });
      toast({ title: "Usuário atualizado!" });
    },
    onError: (erro) =>
      toast({ title: "Erro ao atualizar", description: erro.message, variant: "destructive" }),
  });

  const conviteMutation = useMutation({
    mutationFn: () => base44.users.inviteUser(email.trim(), perfilConvite === "admin" ? "admin" : "user"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users-admin"] });
      setEmail("");
      toast({ title: "Convite enviado!", description: "O usuário recebe o e-mail de acesso." });
    },
    onError: (erro) =>
      toast({ title: "Erro ao convidar", description: erro.message, variant: "destructive" }),
  });

  // Mantém role compatível com os guards: admin vira role admin, demais viram user.
  const handlePerfilChange = (userId, perfil) => {
    updateMutation.mutate({
      userId,
      data: { perfil_acesso: perfil, role: perfil === "admin" ? "admin" : "user" },
    });
  };

  const handleOperatorLink = (userId, operatorId) => {
    updateMutation.mutate({ userId, data: { linked_operator_id: operatorId === "none" ? "" : operatorId } });
  };

  if (loadingUsers || loadingOperators) {
    return (
      <div className="flex justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-card rounded-2xl border border-border p-4 space-y-3">
        <div className="flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-primary" />
          <p className="text-sm font-semibold">Convidar usuário</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@empresa.com"
            type="email"
            className="rounded-xl h-11 flex-1"
          />
          <Select value={perfilConvite} onValueChange={setPerfilConvite}>
            <SelectTrigger className="h-11 rounded-xl sm:w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PERFIS_ACESSO.map((perfil) => (
                <SelectItem key={perfil.value} value={perfil.value}>
                  {perfil.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            className="rounded-xl h-11"
            disabled={!email.trim() || conviteMutation.isPending}
            onClick={() => conviteMutation.mutate()}
          >
            {conviteMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
            Convidar
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground">
          O perfil de acesso é ajustado depois do primeiro acesso, na lista abaixo.
        </p>
      </div>

      <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
        {users.length} usuário{users.length !== 1 ? "s" : ""}
      </p>

      {users.length === 0 ? (
        <div className="text-center py-10 text-muted-foreground">Nenhum usuário cadastrado.</div>
      ) : (
        users.map((user) => (
          <div key={user.id} className="bg-card rounded-2xl border border-border p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-sm truncate">{user.full_name || "—"}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <span className="text-xs text-muted-foreground w-20">Perfil</span>
              <Select
                value={perfilDeAcesso(user) || "operador"}
                onValueChange={(val) => handlePerfilChange(user.id, val)}
                disabled={updateMutation.isPending}
              >
                <SelectTrigger className="flex-1 h-9 rounded-xl text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PERFIS_ACESSO.map((perfil) => (
                    <SelectItem key={perfil.value} value={perfil.value}>
                      {perfil.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Link2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
              <span className="text-xs text-muted-foreground w-20">Operador</span>
              <Select
                value={user.linked_operator_id || "none"}
                onValueChange={(val) => handleOperatorLink(user.id, val)}
                disabled={updateMutation.isPending}
              >
                <SelectTrigger className="flex-1 h-9 rounded-xl text-sm">
                  <SelectValue placeholder="Nenhum vinculado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Nenhum</SelectItem>
                  {operators.map((op) => (
                    <SelectItem key={op.id} value={op.id}>
                      {op.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        ))
      )}
    </div>
  );
}