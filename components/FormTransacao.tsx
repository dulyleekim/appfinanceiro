'use client';

import { useState } from 'react';
import { Transacao, TipoTransacao, CATEGORIAS_RECEITA, CATEGORIAS_DESPESA } from '@/lib/types';
import { gerarId } from '@/lib/utils';

interface Props {
  onSalvar: (t: Transacao) => void;
  onCancelar: () => void;
}

export default function FormTransacao({ onSalvar, onCancelar }: Props) {
  const [tipo, setTipo] = useState<TipoTransacao>('despesa');
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState('');
  const [data, setData] = useState(new Date().toISOString().slice(0, 10));

  const categorias = tipo === 'receita' ? CATEGORIAS_RECEITA : CATEGORIAS_DESPESA;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!descricao || !valor || !categoria) return;

    onSalvar({
      id: gerarId(),
      tipo,
      descricao: descricao.trim(),
      valor: parseFloat(valor),
      categoria,
      data,
    });

    setDescricao('');
    setValor('');
    setCategoria('');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4"
    >
      <h2 className="text-base font-semibold text-gray-700">Nova Transação</h2>

      {/* Tipo */}
      <div className="flex rounded-xl overflow-hidden border border-gray-200">
        {(['despesa', 'receita'] as TipoTransacao[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => { setTipo(t); setCategoria(''); }}
            className={`flex-1 py-2 text-sm font-medium transition-colors ${
              tipo === t
                ? t === 'receita'
                  ? 'bg-green-500 text-white'
                  : 'bg-red-500 text-white'
                : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
          >
            {t === 'receita' ? '↑ Receita' : '↓ Despesa'}
          </button>
        ))}
      </div>

      {/* Descrição */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">Descrição</label>
        <input
          type="text"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Ex: Mercado, Salário..."
          required
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
        />
      </div>

      {/* Valor e Data */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-gray-600 block mb-1">Valor (R$)</label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="0,00"
            required
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-gray-600 block mb-1">Data</label>
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200"
          />
        </div>
      </div>

      {/* Categoria */}
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-1">Categoria</label>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          required
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-200 bg-white"
        >
          <option value="">Selecione...</option>
          {categorias.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Ações */}
      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onCancelar}
          className="flex-1 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="flex-1 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Salvar
        </button>
      </div>
    </form>
  );
}
