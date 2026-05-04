import { NextResponse } from 'next/server';

// A chave de API fica APENAS no servidor (variável de ambiente).
// O frontend chama /api/cotacao — nunca vê a chave diretamente.
export async function GET() {
  const apiKey = process.env.EXCHANGE_API_KEY;

  if (!apiKey) {
    return NextResponse.json({ error: 'API key não configurada' }, { status: 500 });
  }

  try {
    const res = await fetch(
      `https://v6.exchangerate-api.com/v6/${apiKey}/latest/BRL`,
      { next: { revalidate: 3600 } } // cache de 1h no servidor
    );

    if (!res.ok) {
      return NextResponse.json({ error: 'Erro ao buscar cotação' }, { status: 502 });
    }

    const data = await res.json();

    // Retorna apenas os campos necessários — nunca expõe a chave
    return NextResponse.json({
      usd: data.conversion_rates?.USD,
      eur: data.conversion_rates?.EUR,
      atualizadoEm: data.time_last_update_utc,
    });
  } catch {
    return NextResponse.json({ error: 'Falha na requisição' }, { status: 500 });
  }
}
