'use client';

import { Transacao } from '@/lib/types';
import { formatarMoeda, formatarData } from '@/lib/utils';
import { Trash2 } from 'lucide-react';

interface Props {
  transacoes: Transacao[];
  onRemover: (id: string) => void;
}

export default function ListaTransacoes({ transacoes, onRemover }: Props) {
  if (!transacoes.length) {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center text-gray-400 text-sm">
        Nenhuma transação encontrada
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <ul className="divide-y divide-gray-50">
        {transacoes.map((t) => (
          <li key={t.id} className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors">
            <div
              className={`w-2 h-8 rounded-full flex-shrink-0 ${
                t.tipo === 'receita' ? 'bg-green-400' : 'bg-red-400'
              }`}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-700 truncate">{t.descricao}</p>
              <p className="text-xs text-gray-400">
                {t.categoria} · {formatarData(t.data)}
              </p>
            </div>
            <span
              className={`text-sm font-semibold flex-shrink-0 ${
                t.tipo === 'receita' ? 'text-green-600' : 'text-red-500'
              }`}
            >
              {t.tipo === 'receita' ? '+' : '-'} {formatarMoeda(t.valor)}
            </span>
            <button
              onClick={() => onRemover(t.id)}
              className="text-gray-300 hover:text-red-400 transition-colors ml-1"
              title="Excluir"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
