// Ravena Solar — total de simulações para o contador do rodapé (public/js/pagina.js).
// A página pede GET /api/simulacoes; esta rota pergunta ao Supabase só a contagem das
// linhas de public.simulacoes (de todas as pessoas) e responde { "total": N }.
// Nenhum dado pessoal sai do banco. Decisões em DESIGN.md, seção 14.
//
// Variáveis de ambiente no Vercel (nunca no código nem na página; o repositório é público):
//   SUPABASE_URL               endereço do projeto, ex.: https://<ref>.supabase.co
//   SUPABASE_SERVICE_ROLE_KEY  chave de servidor (a tabela tem RLS sem políticas: a chave
//                              pública não lê nada). Aceita a chave antiga (JWT) ou a nova
//                              (sb_secret_...).
//
// O resultado fica guardado 5 minutos no Vercel, para não consultar o banco a cada visita
// (o navegador não guarda, para não mostrar um total velho depois de um erro).

export const dynamic = 'force-dynamic';

const TEMPO_MAX = 8000; // ms
const GUARDA = 300;     // s

function semTotal(status, motivo) {
  console.error('simulacoes:', motivo);
  return Response.json({ erro: 'Total indisponível' }, {
    status,
    headers: { 'Cache-Control': 'no-store' }
  });
}

export async function GET() {
  const base = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  if (!base || !chave) return semTotal(503, 'falta SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY');

  // A chave antiga é um JWT e vai também no Authorization; a nova vai só no apikey.
  const cabecalhos = { apikey: chave, Prefer: 'count=exact' };
  if (chave.startsWith('eyJ')) cabecalhos.Authorization = 'Bearer ' + chave;

  let resposta;
  try {
    // HEAD: o Supabase devolve só a contagem no cabeçalho Content-Range ("0-9/123" ou "*/0").
    resposta = await fetch(base + '/rest/v1/simulacoes?select=id', {
      method: 'HEAD',
      headers: cabecalhos,
      signal: AbortSignal.timeout(TEMPO_MAX),
      cache: 'no-store'
    });
  } catch (e) {
    return semTotal(502, 'Supabase fora do alcance (' + (e && e.name || 'Erro') + ')');
  }

  if (!resposta.ok) return semTotal(502, 'Supabase respondeu ' + resposta.status);

  const intervalo = resposta.headers.get('content-range') || '';
  const total = Number(intervalo.split('/')[1]);
  if (!Number.isInteger(total) || total < 0) return semTotal(502, 'Content-Range inesperado: ' + intervalo);

  return Response.json({ total }, {
    // max-age=0: o navegador não guarda; quem guarda é o Vercel (s-maxage).
    headers: { 'Cache-Control': 'public, max-age=0, s-maxage=' + GUARDA + ', stale-while-revalidate=' + GUARDA * 2 }
  });
}
