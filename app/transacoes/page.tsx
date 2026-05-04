'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Transacao, TipoTransacao } from '@/lib/types';
import { getTransacoes, adicionarTransacao, removerTransacao } from '@/lib/storage';
import FormTransacao from '@/components/FormTransacao';
import ListaTransacoes from '@/components/ListaTransacoes';
import { PlusCircle } from 'lucide-react';
import { Suspense } from 'react';

function TransacoesConteudo() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [filtroTipo, setFiltroTipo] = useState<TipoTransacao | 'todos'>('todos');

  useEffect(() => {
    getTransacoes()
      .then(setTransacoes)
      .catch(() => setErro('Erro ao carregar transações.'))
      .finally(() => setCarregando(false));

    if (searchParams.get('nova') === '1') {
      setMostrarForm(true);
      router.replace('/transacoes');
    }
  }, [searchParams, router]);

  async function handleSalvar(t: Omit<Transacao, 'id'>) {
    try {
      const nova = await adicionarTransacao(t);
      setTransacoes((prev) => [nova, ...prev]);
      setMostrarForm(false);
    } catch {
      setErro('Erro ao salvar transação.');
    }
  }

  async function handleRemover(id: string) {
    try {
      await removerTransacao(id);
      setTransacoes((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setErro('Erro ao remover transação.');
    }
  }

  const filtradas =
    filtroTipo === 'todos' ? transacoes : transacoes.filter((t) => t.tipo === filtroTipo);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-800">Transações</h1>
          <p className="text-sm text-gray-500">{transacoes.length} registros no total</p>
        </div>
        <button
          onClick={() => setMostrarForm(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <PlusCircle className="w-4 h-4" /> Nova
        </button>
      </div>

      {erro && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
          {erro}
        </div>
      )}

      {mostrarForm && (
        <FormTransacao onSalvar={handleSalvar} onCancelar={() => setMostrarForm(false)} />
      )}

      <div className="flex gap-2">
        {(['todos', 'receita', 'despesa'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFiltroTipo(f)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filtroTipo === f
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            {f === 'todos' ? 'Todos' : f === 'receita' ? 'Receitas' : 'Despesas'}
          </button>
        ))}
      </div>

      {carregando ? (
        <div className="text-sm text-gray-400 py-4">Carregando...</div>
      ) : (
        <ListaTransacoes transacoes={filtradas} onRemover={handleRemover} />
      )}
    </div>
  );
}

export default function TransacoesPage() {
  return (
    <Suspense>
      <TransacoesConteudo />
    </Suspense>
  );
}
