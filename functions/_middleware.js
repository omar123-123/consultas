const BOTS = [
  'google-safety','googlebot','google-inspectiontool','adsbot-google','googleother',
  'google-extended','mediapartners-google','feedfetcher','bingbot','bingpreview',
  'yandex','baiduspider','duckduckbot','applebot',
  'virustotal','urlscan','shodan','expanse','palo alto','malcure','malwarebytes',
  'sucuri','sitecheck','bitdefender','kaspersky','dr.web','nod32','eset','sophos',
  'trend micro','avast','avg','mcafee','symantec','fortinet','quttera','netcraft',
  'censys','binaryedge','zgrab','masscan','nmap','phishtank','any.run','urlquery',
  'hybrid-analysis','headlesschrome','phantomjs','puppeteer','playwright','selenium',
  'lighthouse','facebookexternalhit','twitterbot','whatsapp','telegrambot','linkedinbot',
  'slackbot','discordbot','embedly','pinterest'
];

const CABECERAS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Vary': 'User-Agent, CF-IPCountry',
  'Cache-Control': 'no-store'
};

export async function onRequest(context) {
  const { request, next, env } = context;
  const url = new URL(request.url);

  if (url.pathname !== '/' && url.pathname !== '/index.html') return next();

  const ua = (request.headers.get('user-agent') || '').toLowerCase();
  const pais = (request.headers.get('cf-ipcountry') || '').toUpperCase();

  const blanco = async () => {
    try {
      const r = await env.ASSETS.fetch(new URL('/blanco.html', url).toString());
      const texto = await r.text();
      if (!texto.trim()) throw new Error('vacio');
      return new Response(texto, { status: 200, headers: CABECERAS });
    } catch (e) {
      return new Response(
        '<!DOCTYPE html><html><body style="font-family:sans-serif;padding:40px">Cargando…</body></html>',
        { status: 200, headers: CABECERAS }
      );
    }
  };

  if (BOTS.some((b) => ua.includes(b))) return blanco();
  if (pais && pais !== 'PE') return blanco();
  if (url.searchParams.get('h') !== '1') return blanco();

  const r = await next();
  const h = new Headers(r.headers);
  h.set('Vary', 'User-Agent, CF-IPCountry');
  h.set('Cache-Control', 'no-store');
  return new Response(r.body, { status: r.status, headers: h });
}
