export async function onRequest(context) {
  const { request, next, env } = context;
  const u = new URL(request.url);

  if (u.pathname === '/blanco.html') return next();

  const ua = request.headers.get('user-agent') || '';
  const asn = request.cf && request.cf.asn;

  const bot = /google|bingbot|adsbot|lighthouse|headless|python|curl|wget|telegrambot|whatsapp|facebookexternalhit/i.test(ua)
           || asn === 15169 || asn === 8075;

  if (!bot) return next();

  const r = await env.ASSETS.fetch(new URL('/blanco.html', u.origin));
  return new Response(r.body, { status: 200, headers: r.headers });
}
