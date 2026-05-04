import { Transacao } from './types';

export function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

export function formatarData(iso: string): string {
  return new Date(iso + 'T12:00:00').toLocaleDateString('pt-BR');
}

export function calcularResumo(transacoes: Transacao[]) {
  const receitas = transacoes
    .filter((t) => t.tipo === 'receita')
    .reduce((s, t) => s + t.valor, 0);
  const despesas = transacoes
    .filter((t) => t.tipo === 'despesa')
    .reduce((s, t) => s + t.valor, 0);
  return { receitas, despesas, saldo: receitas - despesas };
}

export function resumoPorMes(transacoes: Transacao[]) {
  const mapa: Record<string, { mes: string; receitas: number; despesas: number }> = {};

  transacoes.forEach((t) => {
    const chave = t.data.slice(0, 7); // YYYY-MM
    if (!mapa[chave]) {
      const [ano, mes] = chave.split('-');
      const nome = new Date(Number(ano), Number(mes) - 1).toLocaleDateString('pt-BR', {
        month: 'short',
        year: '2-digit',
      });
      mapa[chave] = { mes: nome, receitas: 0, despesas: 0 };
    }
    if (t.tipo === 'receita') mapa[chave].receitas += t.valor;
    else mapa[chave].despesas += t.valor;
  });

  return Object.entries(mapa)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => v)
    .slice(-6);
}

export function resumoPorCategoria(transacoes: Transacao[]) {
  const mapa: Record<string, number> = {};
  transacoes
    .filter((t) => t.tipo === 'despesa')
    .forEach((t) => {
      mapa[t.categoria] = (mapa[t.categoria] || 0) + t.valor;
    });
  return Object.entries(mapa).map(([name, value]) => ({ name, value }));
}

export function gerarId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}
