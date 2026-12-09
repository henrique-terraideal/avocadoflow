import React from 'react';
import { ShieldX } from 'lucide-react';
import LogoBravo from '@/components/layout/LogoBravo';

const UserNotRegisteredError = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background px-4 py-10">
      <div className="mb-8">
        <LogoBravo height={34} />
      </div>

      <div className="max-w-md w-full p-8 bg-card rounded-2xl shadow-sm border border-border">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 mb-5 rounded-full bg-destructive/10">
            <ShieldX className="w-8 h-8 text-destructive" />
          </div>

          <h1 className="font-heading text-2xl font-bold text-foreground mb-3">Usuário não autorizado</h1>
          <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
            Esta conta não está cadastrada no Harvest Track Go. Solicite o convite ao administrador
            responsável para liberar o acesso.
          </p>

          <div className="p-4 bg-muted/50 rounded-xl text-sm text-muted-foreground text-left">
            <p className="font-semibold text-foreground mb-1.5">Se você acredita que é um engano:</p>
            <ul className="space-y-1">
              <li>• Confirme se está usando a conta corporativa correta</li>
              <li>• Peça o convite ao administrador do aplicativo</li>
              <li>• Saia e entre novamente após receber o convite</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserNotRegisteredError;