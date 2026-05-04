import { Transacao } from './types';

const STORAGE_KEY = 'app_financeiro_transacoes';

export function getTransacoes(): Transacao[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function salvarTransacoes(transacoes: Transacao[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transacoes));
}

export function adicionarTransacao(transacao: Transacao): Transacao[] {
  const lista = getTransacoes();
  const atualizada = [transacao, ...lista];
  salvarTransacoes(atualizada);
  return atualizada;
}

export function removerTransacao(id: string): Transacao[] {
  const lista = getTransacoes().filter((t) => t.id !== id);
  salvarTransacoes(lista);
  return lista;
}
