// Endereços falsos deixados pela invasão do WordPress antigo (Japanese keyword hack), no formato
// https://falaefluencia.com.br/?products/detail/original/i<número>/
// Sem esta regra o site devolve a página inicial com status 200 e o Google mantém o lixo indexado.
// 410 diz ao Google que a página foi apagada de propósito. Copiado para Site_Vercel pelo build_site.py.
export const config = { matcher: '/' };

export default function middleware(request) {
  const busca = new URL(request.url).search;
  if (busca.startsWith('?products')) {
    return new Response('Página removida.', {
      status: 410,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
    });
  }
}
