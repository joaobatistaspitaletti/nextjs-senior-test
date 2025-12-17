"use client";


import { Button } from "@/components/ui/button";


export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="p-6 space-y-4">
      <p className="text-destructive">Erro ao carregar usuários</p>
      <Button onClick={reset}>Tentar novamente</Button>
    </div>
  );
}