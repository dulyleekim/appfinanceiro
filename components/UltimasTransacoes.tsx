'use client';

import { Transacao } from '@/lib/types';
import { formatarMoeda, formatarData } from '@/lib/utils';
import Link from 'next/link';

interface Props {
  transacoes: Transacao[];
}

export default function UltimasTransacoes({ transacoes }: Props) {
  const recentes = transacoes.slice(0, 5);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-700">Últimas Transações</h2>
        <Link href="/transacoes" className="text-sm text-blue-600 hover:underline">
          Ver todas
        </Link>
      </div>

      {recentes.length === 0 ? (
        <p className="text-gray-400 text-sm text-center py-6">Nenhuma transação ainda</p>
      ) : (
        <ul className="divide-y divide-gray-50">
          {recentes.map((t) => (
            <li key={t.id} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-gray-700">{t.descricao}</p>
                <p className="text-xs text-gray-400">
                  {t.categoria} · {formatarData(t.data)}
                </p>
              </div>
              <span
                className={`text-sm font-semibold ${
                  t.tipo === 'receita' ? 'text-green-600' : 'text-red-500'
                }`}
              >
                {t.tipo === 'receita' ? '+' : '-'} {formatarMoeda(t.valor)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
