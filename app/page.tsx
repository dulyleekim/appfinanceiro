'use client';

export const dynamic = 'force-dynamic';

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
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    getTransacoes()
      .then(setTransacoes)
      .catch(() => setErro('Erro ao carregar transações. Verifique as variáveis de ambiente.'))
      .finally(() => setCarregando(false));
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

      {erro && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
          {erro}
        </div>
      )}

      {carregando ? (
        <div className="text-sm text-gray-400 py-4">Carregando...</div>
      ) : (
        <>
          <ResumoCards saldo={saldo} receitas={receitas} despesas={despesas} />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <GraficoMensal dados={dadosMensais} />
            <GraficoCategoria dados={dadosCategoria} />
          </div>
          <UltimasTransacoes transacoes={transacoes} />
        </>
      )}
    </div>
  );
}
