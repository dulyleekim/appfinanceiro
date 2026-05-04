'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { formatarMoeda } from '@/lib/utils';

interface Dado {
  mes: string;
  receitas: number;
  despesas: number;
}

interface Props {
  dados: Dado[];
}

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3 shadow text-sm">
      <p className="font-semibold mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.fill }}>
          {p.name === 'receitas' ? 'Receitas' : 'Despesas'}: {formatarMoeda(p.value)}
        </p>
      ))}
    </div>
  );
}

export default function GraficoMensal({ dados }: Props) {
  if (!dados.length) {
    return (
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-center h-48 text-gray-400 text-sm">
        Sem dados para exibir
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h2 className="text-base font-semibold text-gray-700 mb-4">Receitas × Despesas (últimos 6 meses)</h2>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={dados} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend formatter={(v) => (v === 'receitas' ? 'Receitas' : 'Despesas')} />
          <Bar dataKey="receitas" fill="#22c55e" radius={[6, 6, 0, 0]} />
          <Bar dataKey="despesas" fill="#ef4444" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
