import { Transacao } from './types';
import { getSupabase } from './supabase';

export async function getTransacoes(): Promise<Transacao[]> {
  const { data, error } = await getSupabase()
    .from('transacoes')
    .select('*')
    .order('data', { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    tipo: row.tipo,
    descricao: row.descricao,
    valor: row.valor,
    categoria: row.categoria,
    data: row.data,
  }));
}

export async function adicionarTransacao(
  transacao: Omit<Transacao, 'id'>
): Promise<Transacao> {
  const { data, error } = await getSupabase()
    .from('transacoes')
    .insert([transacao])
    .select()
    .single();

  if (error) throw error;
  return data as Transacao;
}

export async function removerTransacao(id: string): Promise<void> {
  const { error } = await getSupabase().from('transacoes').delete().eq('id', id);
  if (error) throw error;
}
