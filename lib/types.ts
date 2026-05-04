export type TipoTransacao = 'receita' | 'despesa';

export interface Transacao {
  id: string;
  tipo: TipoTransacao;
  descricao: string;
  valor: number;
  categoria: string;
  data: string; // ISO date string
}

export const CATEGORIAS_RECEITA = [
  'Salário',
  'Freelance',
  'Investimentos',
  'Vendas',
  'Outros',
];

export const CATEGORIAS_DESPESA = [
  'Alimentação',
  'Transporte',
  'Saúde',
  'Educação',
  'Moradia',
  'Lazer',
  'Roupas',
  'Assinaturas',
  'Outros',
];

export const CORES_CATEGORIA: Record<string, string> = {
  Salário: '#22c55e',
  Freelance: '#3b82f6',
  Investimentos: '#a855f7',
  Vendas: '#f59e0b',
  Alimentação: '#ef4444',
  Transporte: '#f97316',
  Saúde: '#ec4899',
  Educação: '#6366f1',
  Moradia: '#14b8a6',
  Lazer: '#eab308',
  Roupas: '#8b5cf6',
  Assinaturas: '#06b6d4',
  Outros: '#6b7280',
};
