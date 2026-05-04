'use client';

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { CORES_CATEGORIA } from '@/lib/types';
import { formatarMoeda } from '@/lib/utils';

interface Dado {
  name: string;
  value: number;
}

interface Props {
  dados: Dado[];
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl p-3 shadow text-sm">
      <p className="font-semibold">{payload[0].name}</p>
      <p>{formatarMoeda(payload[0].value)}</p>
    </div>
  );
}

export default function GraficoCategoria({ dados }: Props) {
  if (!dados.length) {
    return (
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-center h-48 text-gray-400 text-sm">
        Sem despesas registradas
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h2 className="text-base font-semibold text-gray-700 mb-4">Despesas por Categoria</h2>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={dados} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
            {dados.map((entry) => (
              <Cell key={entry.name} fill={CORES_CATEGORIA[entry.name] || '#6b7280'} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend formatter={(v) => <span className="text-sm">{v}</span>} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
