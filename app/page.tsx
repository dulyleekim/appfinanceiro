'use client';

import { useEffect, useState } from 'react';
import { Transacao } from '@/lib/types';
import { getTransacoes } from '@/lib/storage';
import { calcularResumo, resumoPorMes, resumoPorCategoria } from '@/lib/utils';
import ResumoCards from '@/components/ResumoCards';
import GraficoMensal from '@/components/GraficoMensal';
import GraficoCategoria from '@/components/GraficoCategoria';
import UltimasTransacoes from '@/components/UltimasTransacoes';

export default function Dashboard() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);

  useEffect(() => {
    setTransacoes(getTransacoes());
  }, []);

  const { saldo, receitas, despesas } = calcularResumo(transacoes);
  const dadosMensais = resumoPorMes(transacoes);
  const dadosCategoria = resumoPorCategoria(transacoes);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500">Visão geral das suas finanças</p>
      </div>

      <ResumoCards saldo={saldo} receitas={receitas} despesas={despesas} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GraficoMensal dados={dadosMensais} />
        <GraficoCategoria dados={dadosCategoria} />
      </div>

      <UltimasTransacoes transacoes={transacoes} />
    </div>
  );
}
