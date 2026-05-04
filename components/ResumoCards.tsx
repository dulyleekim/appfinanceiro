'use client';

import { formatarMoeda } from '@/lib/utils';
import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react';

interface Props {
  saldo: number;
  receitas: number;
  despesas: number;
}

export default function ResumoCards({ saldo, receitas, despesas }: Props) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
        <div className="bg-blue-100 p-3 rounded-xl">
          <Wallet className="text-blue-600 w-6 h-6" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Saldo Total</p>
          <p className={`text-xl font-bold ${saldo >= 0 ? 'text-gray-800' : 'text-red-600'}`}>
            {formatarMoeda(saldo)}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
        <div className="bg-green-100 p-3 rounded-xl">
          <ArrowUpCircle className="text-green-600 w-6 h-6" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Receitas</p>
          <p className="text-xl font-bold text-green-600">{formatarMoeda(receitas)}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
        <div className="bg-red-100 p-3 rounded-xl">
          <ArrowDownCircle className="text-red-500 w-6 h-6" />
        </div>
        <div>
          <p className="text-sm text-gray-500">Despesas</p>
          <p className="text-xl font-bold text-red-500">{formatarMoeda(despesas)}</p>
        </div>
      </div>
    </div>
  );
}
